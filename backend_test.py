import requests
import sys
import json
from datetime import datetime

class TechV3APITester:
    def __init__(self, base_url="https://digital-nexus-43.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=30)

            success = response.status_code == expected_status
            
            result = {
                'test_name': name,
                'method': method,
                'endpoint': endpoint,
                'expected_status': expected_status,
                'actual_status': response.status_code,
                'success': success,
                'response_data': None,
                'error': None
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    result['response_data'] = response.json()
                except:
                    result['response_data'] = response.text
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                result['error'] = response.text

            self.test_results.append(result)
            return success, response

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                'test_name': name,
                'method': method,
                'endpoint': endpoint,
                'expected_status': expected_status,
                'actual_status': None,
                'success': False,
                'response_data': None,
                'error': str(e)
            }
            self.test_results.append(result)
            return False, None

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_contact_form_submission(self):
        """Test contact form submission"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+1234567890",
            "company": "Test Company",
            "service": "Website Development",
            "message": "This is a test message for Tech V3 contact form."
        }
        
        success, response = self.run_test(
            "Contact Form Submission",
            "POST",
            "contact",
            200,
            data=test_data
        )
        
        if success and response:
            try:
                response_data = response.json()
                if response_data.get('status') == 'success':
                    print(f"   ✅ Contact form response: {response_data.get('message')}")
                    return response_data.get('id')
                else:
                    print(f"   ❌ Unexpected response status: {response_data}")
            except Exception as e:
                print(f"   ❌ Failed to parse response: {e}")
        
        return None

    def test_get_contact_submissions(self):
        """Test getting contact submissions"""
        return self.run_test("Get Contact Submissions", "GET", "contact", 200)

    def test_invalid_contact_submission(self):
        """Test contact form with invalid data"""
        invalid_data = {
            "name": "",  # Missing required field
            "email": "invalid-email",  # Invalid email format
            "service": "Website Development",
            "message": "Test message"
        }
        
        # This should return 422 (validation error) or 400 (bad request)
        success, response = self.run_test(
            "Invalid Contact Form Data",
            "POST",
            "contact",
            422,  # FastAPI validation error
            data=invalid_data
        )
        
        # If 422 didn't work, try 400
        if not success and response and response.status_code == 400:
            print("   ℹ️  Got 400 instead of 422 - still valid error response")
            return True
            
        return success

def main():
    print("🚀 Starting Tech V3 API Testing...")
    print("=" * 50)
    
    # Setup
    tester = TechV3APITester()
    
    # Run tests
    print("\n📡 Testing API Connectivity...")
    tester.test_api_root()
    
    print("\n📝 Testing Contact Form...")
    submission_id = tester.test_contact_form_submission()
    
    print("\n📋 Testing Contact Submissions Retrieval...")
    tester.test_get_contact_submissions()
    
    print("\n🚫 Testing Invalid Data Handling...")
    tester.test_invalid_contact_submission()
    
    # Print results summary
    print("\n" + "=" * 50)
    print(f"📊 Test Results Summary:")
    print(f"   Tests Run: {tester.tests_run}")
    print(f"   Tests Passed: {tester.tests_passed}")
    print(f"   Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    # Print detailed results
    print(f"\n📋 Detailed Results:")
    for result in tester.test_results:
        status = "✅ PASS" if result['success'] else "❌ FAIL"
        print(f"   {status} - {result['test_name']}")
        if not result['success'] and result['error']:
            print(f"      Error: {result['error'][:100]}...")
    
    # Save results to file
    results_file = f"/app/test_reports/backend_api_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
    try:
        with open(results_file, 'w') as f:
            json.dump({
                'timestamp': datetime.now().isoformat(),
                'summary': {
                    'tests_run': tester.tests_run,
                    'tests_passed': tester.tests_passed,
                    'success_rate': (tester.tests_passed/tester.tests_run)*100
                },
                'test_results': tester.test_results
            }, f, indent=2)
        print(f"\n💾 Results saved to: {results_file}")
    except Exception as e:
        print(f"\n⚠️  Failed to save results: {e}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())