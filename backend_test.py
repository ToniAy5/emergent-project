import requests
import sys
from datetime import datetime
import json

class TKSAPITester:
    def __init__(self, base_url="https://express-transport-2.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:500]}")
                self.failed_tests.append({
                    'name': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'response': response.text[:500]
                })

            return success, response.json() if success and response.content else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                'name': name,
                'error': str(e)
            })
            return False, {}

    def test_health_check(self):
        """Test health check endpoint"""
        return self.run_test(
            "Health Check",
            "GET",
            "api/health",
            200
        )

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "api/",
            200
        )

    def test_services_endpoint(self):
        """Test services endpoint"""
        return self.run_test(
            "Services List",
            "GET",
            "api/services",
            200
        )

    def test_contact_form_submission(self):
        """Test contact form submission"""
        contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+49 123 456789",
            "company": "Test Company",
            "service": "kurierdienste",
            "message": "This is a test message for the contact form.",
            "language": "de"
        }
        
        return self.run_test(
            "Contact Form Submission",
            "POST",
            "api/contact",
            200,
            data=contact_data
        )

    def test_quote_request_submission(self):
        """Test quote request submission"""
        quote_data = {
            "name": "Test Customer",
            "email": "customer@example.com",
            "phone": "+49 987 654321",
            "company": "Test Corp",
            "pickup_address": "Störwiesen 1, 24539 Neumünster",
            "delivery_address": "Hauptstraße 123, 20095 Hamburg",
            "service_type": "same-day",
            "weight": "5 kg",
            "dimensions": "30x20x10 cm",
            "date_needed": "2024-12-20",
            "is_hazardous": False,
            "additional_info": "Test quote request",
            "language": "de"
        }
        
        return self.run_test(
            "Quote Request Submission",
            "POST",
            "api/quote",
            200,
            data=quote_data
        )

    def test_get_contact_forms(self):
        """Test getting contact forms (admin endpoint)"""
        return self.run_test(
            "Get Contact Forms",
            "GET",
            "api/contact",
            200
        )

    def test_get_quote_requests(self):
        """Test getting quote requests (admin endpoint)"""
        return self.run_test(
            "Get Quote Requests",
            "GET",
            "api/quote",
            200
        )

def main():
    print("🚀 Starting TKS Kurier-Service API Tests")
    print("=" * 50)
    
    tester = TKSAPITester()

    # Test all endpoints
    print("\n📋 Testing Basic Endpoints...")
    tester.test_health_check()
    tester.test_root_endpoint()
    tester.test_services_endpoint()

    print("\n📝 Testing Form Submissions...")
    tester.test_contact_form_submission()
    tester.test_quote_request_submission()

    print("\n📊 Testing Admin Endpoints...")
    tester.test_get_contact_forms()
    tester.test_get_quote_requests()

    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for test in tester.failed_tests:
            if 'error' in test:
                print(f"   - {test['name']}: {test['error']}")
            else:
                print(f"   - {test['name']}: Expected {test.get('expected')}, got {test.get('actual')}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"\n✅ Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())