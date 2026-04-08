"""
Backend API tests for TKS Kurier-Service - Iteration 4
Tests: Health check, Contact form, Quote form, Services endpoint
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthCheck:
    """Health check endpoint tests"""
    
    def test_health_endpoint(self):
        """Test /api/health returns healthy status"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "timestamp" in data
        print("PASS: Health check endpoint working")

    def test_root_endpoint(self):
        """Test /api/ returns API info"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert data["status"] == "online"
        print("PASS: Root API endpoint working")


class TestContactForm:
    """Contact form endpoint tests"""
    
    def test_contact_form_submission(self):
        """Test POST /api/contact creates a contact form entry"""
        payload = {
            "name": "TEST_Contact User",
            "email": "test@example.com",
            "phone": "+49 123 456789",
            "company": "TEST Company",
            "service": "kurierdienste",
            "message": "This is a test message from automated testing iteration 4.",
            "language": "de"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["message"] == payload["message"]
        assert "id" in data
        assert data["status"] == "new"
        print("PASS: Contact form submission working")
    
    def test_contact_form_validation_missing_name(self):
        """Test contact form validation - missing name"""
        payload = {
            "email": "test@example.com",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422  # Validation error
        print("PASS: Contact form validation working - rejects missing name")
    
    def test_contact_form_validation_invalid_email(self):
        """Test contact form validation - invalid email"""
        payload = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422  # Validation error
        print("PASS: Contact form validation working - rejects invalid email")
    
    def test_get_contact_forms(self):
        """Test GET /api/contact returns list of contact forms"""
        response = requests.get(f"{BASE_URL}/api/contact")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"PASS: Get contact forms working - found {len(data)} entries")


class TestQuoteForm:
    """Quote request endpoint tests"""
    
    def test_quote_form_submission(self):
        """Test POST /api/quote creates a quote request"""
        payload = {
            "name": "TEST_Quote User",
            "email": "quote@example.com",
            "phone": "+49 987 654321",
            "company": "TEST Quote Company",
            "pickup_address": "Berlin, Germany",
            "delivery_address": "Hamburg, Germany",
            "service_type": "same-day",
            "weight": "10 kg",
            "dimensions": "50x30x20 cm",
            "date_needed": "2026-04-15",
            "is_hazardous": False,
            "additional_info": "Test quote request from iteration 4",
            "language": "de"
        }
        response = requests.post(f"{BASE_URL}/api/quote", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["pickup_address"] == payload["pickup_address"]
        assert data["delivery_address"] == payload["delivery_address"]
        assert "id" in data
        assert data["status"] == "pending"
        print("PASS: Quote form submission working")
    
    def test_quote_form_validation_missing_required(self):
        """Test quote form validation - missing required fields"""
        payload = {
            "name": "Test User",
            "email": "test@example.com"
            # Missing phone, pickup_address, delivery_address, service_type
        }
        response = requests.post(f"{BASE_URL}/api/quote", json=payload)
        assert response.status_code == 422  # Validation error
        print("PASS: Quote form validation working - rejects missing required fields")
    
    def test_get_quote_requests(self):
        """Test GET /api/quote returns list of quote requests"""
        response = requests.get(f"{BASE_URL}/api/quote")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"PASS: Get quote requests working - found {len(data)} entries")


class TestServicesEndpoint:
    """Services endpoint tests"""
    
    def test_get_services(self):
        """Test GET /api/services returns list of services"""
        response = requests.get(f"{BASE_URL}/api/services")
        assert response.status_code == 200
        data = response.json()
        assert "services" in data
        assert isinstance(data["services"], list)
        assert len(data["services"]) == 5  # 5 services defined
        
        # Verify service IDs
        service_ids = [s["id"] for s in data["services"]]
        expected_ids = ["kurierdienste", "same-day", "gefahrgut", "sondertransporte", "verteilertouren"]
        for expected_id in expected_ids:
            assert expected_id in service_ids, f"Missing service: {expected_id}"
        
        print("PASS: Services endpoint working - all 5 services returned")
    
    def test_services_have_translations(self):
        """Test services have both DE and EN translations"""
        response = requests.get(f"{BASE_URL}/api/services")
        assert response.status_code == 200
        data = response.json()
        
        for service in data["services"]:
            assert "name_de" in service, f"Service {service['id']} missing name_de"
            assert "name_en" in service, f"Service {service['id']} missing name_en"
            assert "description_de" in service, f"Service {service['id']} missing description_de"
            assert "description_en" in service, f"Service {service['id']} missing description_en"
        
        print("PASS: All services have DE and EN translations")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
