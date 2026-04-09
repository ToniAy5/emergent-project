"""
Backend API Tests for TKS Kurier-Service - Iteration 5
Tests: Health check, Contact form, Quote form, Services endpoint
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthCheck:
    """Health check endpoint tests"""
    
    def test_health_endpoint_returns_200(self):
        """Test that /api/health returns 200 status"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "timestamp" in data
        print(f"✓ Health check passed: {data}")

    def test_root_api_endpoint(self):
        """Test that /api/ returns API info"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert "TKS" in data["message"]
        print(f"✓ Root API endpoint passed: {data}")


class TestContactForm:
    """Contact form endpoint tests"""
    
    def test_contact_form_submission_success(self):
        """Test successful contact form submission"""
        payload = {
            "name": "TEST_Contact User",
            "email": "test_contact@example.com",
            "phone": "+49 123 456789",
            "company": "TEST Company GmbH",
            "service": "kurierdienste",
            "message": "This is a test message from automated testing. Please ignore.",
            "language": "de"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert "id" in data
        assert data["status"] == "new"
        print(f"✓ Contact form submission passed: id={data['id']}")
    
    def test_contact_form_validation_missing_name(self):
        """Test contact form validation - missing name"""
        payload = {
            "email": "test@example.com",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422  # Validation error
        print("✓ Contact form validation (missing name) passed")
    
    def test_contact_form_validation_invalid_email(self):
        """Test contact form validation - invalid email"""
        payload = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422  # Validation error
        print("✓ Contact form validation (invalid email) passed")
    
    def test_contact_form_validation_short_message(self):
        """Test contact form validation - message too short"""
        payload = {
            "name": "Test User",
            "email": "test@example.com",
            "message": "Short"  # Less than 10 chars
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422  # Validation error
        print("✓ Contact form validation (short message) passed")
    
    def test_get_contact_forms(self):
        """Test getting all contact forms (admin endpoint)"""
        response = requests.get(f"{BASE_URL}/api/contact")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Get contact forms passed: {len(data)} forms found")


class TestQuoteForm:
    """Quote request endpoint tests"""
    
    def test_quote_form_submission_success(self):
        """Test successful quote form submission"""
        payload = {
            "name": "TEST_Quote User",
            "email": "test_quote@example.com",
            "phone": "+49 123 456789",
            "company": "TEST Quote Company GmbH",
            "pickup_address": "Störwiesen 1-3, 24539 Neumünster",
            "delivery_address": "Hauptstraße 10, 20095 Hamburg",
            "service_type": "kurierdienste",
            "weight": "25 kg",
            "dimensions": "50×40×30 cm",
            "is_hazardous": False,
            "additional_info": "Test quote request from automated testing.",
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
        print(f"✓ Quote form submission passed: id={data['id']}")
    
    def test_quote_form_validation_missing_required_fields(self):
        """Test quote form validation - missing required fields"""
        payload = {
            "name": "Test User",
            "email": "test@example.com"
            # Missing phone, pickup_address, delivery_address, service_type
        }
        response = requests.post(f"{BASE_URL}/api/quote", json=payload)
        assert response.status_code == 422  # Validation error
        print("✓ Quote form validation (missing fields) passed")
    
    def test_quote_form_with_hazardous_goods(self):
        """Test quote form with hazardous goods flag"""
        payload = {
            "name": "TEST_Hazmat User",
            "email": "test_hazmat@example.com",
            "phone": "+49 123 456789",
            "pickup_address": "Test Pickup Address",
            "delivery_address": "Test Delivery Address",
            "service_type": "gefahrgut",
            "is_hazardous": True,
            "language": "de"
        }
        response = requests.post(f"{BASE_URL}/api/quote", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["is_hazardous"] == True
        assert data["service_type"] == "gefahrgut"
        print(f"✓ Quote form with hazardous goods passed: id={data['id']}")
    
    def test_get_quote_requests(self):
        """Test getting all quote requests (admin endpoint)"""
        response = requests.get(f"{BASE_URL}/api/quote")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Get quote requests passed: {len(data)} requests found")


class TestServicesEndpoint:
    """Services endpoint tests"""
    
    def test_get_services_returns_all_services(self):
        """Test that /api/services returns all 5 services"""
        response = requests.get(f"{BASE_URL}/api/services")
        assert response.status_code == 200
        data = response.json()
        assert "services" in data
        services = data["services"]
        assert len(services) == 5
        
        # Verify service IDs
        service_ids = [s["id"] for s in services]
        expected_ids = ["kurierdienste", "same-day", "gefahrgut", "sondertransporte", "verteilertouren"]
        for expected_id in expected_ids:
            assert expected_id in service_ids, f"Missing service: {expected_id}"
        
        print(f"✓ Services endpoint passed: {len(services)} services found")
    
    def test_services_have_bilingual_content(self):
        """Test that services have both German and English content"""
        response = requests.get(f"{BASE_URL}/api/services")
        assert response.status_code == 200
        data = response.json()
        
        for service in data["services"]:
            assert "name_de" in service, f"Missing name_de for {service['id']}"
            assert "name_en" in service, f"Missing name_en for {service['id']}"
            assert "description_de" in service, f"Missing description_de for {service['id']}"
            assert "description_en" in service, f"Missing description_en for {service['id']}"
        
        print("✓ Services bilingual content check passed")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
