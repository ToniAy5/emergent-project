"""
TKS Kurier-Service API Tests
Tests for contact form, quote request, and services endpoints
"""
import pytest
import requests
import os
import uuid

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthAndRoot:
    """Health check and root endpoint tests"""
    
    def test_health_check(self):
        """Test /api/health endpoint returns healthy status"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "timestamp" in data
        print(f"Health check passed: {data}")
    
    def test_root_endpoint(self):
        """Test /api/ root endpoint"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert data["message"] == "TKS Kurier-Service API"
        assert data["status"] == "online"
        print(f"Root endpoint passed: {data}")


class TestServicesEndpoint:
    """Services endpoint tests"""
    
    def test_get_services(self):
        """Test /api/services returns list of services"""
        response = requests.get(f"{BASE_URL}/api/services")
        assert response.status_code == 200
        data = response.json()
        assert "services" in data
        assert len(data["services"]) == 5
        
        # Verify service IDs
        service_ids = [s["id"] for s in data["services"]]
        expected_ids = ["kurierdienste", "same-day", "gefahrgut", "sondertransporte", "verteilertouren"]
        assert service_ids == expected_ids
        
        # Verify each service has required fields
        for service in data["services"]:
            assert "id" in service
            assert "name_de" in service
            assert "name_en" in service
            assert "description_de" in service
            assert "description_en" in service
        print(f"Services endpoint passed: {len(data['services'])} services returned")


class TestContactForm:
    """Contact form submission tests"""
    
    def test_submit_contact_form_success(self):
        """Test successful contact form submission"""
        unique_id = str(uuid.uuid4())[:8]
        payload = {
            "name": f"TEST_User_{unique_id}",
            "email": f"test_{unique_id}@example.com",
            "phone": "+49 123 456789",
            "company": "Test Company",
            "service": "kurierdienste",
            "message": "This is a test message for the contact form submission.",
            "language": "de"
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["message"] == payload["message"]
        assert data["status"] == "new"
        assert "id" in data
        assert "created_at" in data
        print(f"Contact form submission passed: {data['id']}")
    
    def test_submit_contact_form_minimal(self):
        """Test contact form with minimal required fields"""
        unique_id = str(uuid.uuid4())[:8]
        payload = {
            "name": f"TEST_Minimal_{unique_id}",
            "email": f"minimal_{unique_id}@example.com",
            "message": "Minimal test message for contact form."
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        print(f"Minimal contact form passed: {data['id']}")
    
    def test_submit_contact_form_invalid_email(self):
        """Test contact form with invalid email"""
        payload = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "Test message"
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422  # Validation error
        print("Invalid email validation passed")
    
    def test_submit_contact_form_missing_required(self):
        """Test contact form with missing required fields"""
        payload = {
            "name": "Test User"
            # Missing email and message
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422  # Validation error
        print("Missing required fields validation passed")
    
    def test_get_contact_forms(self):
        """Test getting all contact forms (admin endpoint)"""
        response = requests.get(f"{BASE_URL}/api/contact")
        assert response.status_code == 200
        
        data = response.json()
        assert isinstance(data, list)
        print(f"Get contact forms passed: {len(data)} forms found")


class TestQuoteRequest:
    """Quote request submission tests"""
    
    def test_submit_quote_request_success(self):
        """Test successful quote request submission"""
        unique_id = str(uuid.uuid4())[:8]
        payload = {
            "name": f"TEST_Quote_{unique_id}",
            "email": f"quote_{unique_id}@example.com",
            "phone": "+49 123 456789",
            "company": "Test Transport GmbH",
            "pickup_address": "Musterstraße 1, 24539 Neumünster",
            "delivery_address": "Beispielweg 5, 20095 Hamburg",
            "service_type": "same-day",
            "weight": "25 kg",
            "dimensions": "50x40x30 cm",
            "date_needed": "2026-02-01",
            "is_hazardous": False,
            "additional_info": "Please handle with care",
            "language": "de"
        }
        
        response = requests.post(f"{BASE_URL}/api/quote", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["pickup_address"] == payload["pickup_address"]
        assert data["delivery_address"] == payload["delivery_address"]
        assert data["service_type"] == payload["service_type"]
        assert data["status"] == "pending"
        assert "id" in data
        assert "created_at" in data
        print(f"Quote request submission passed: {data['id']}")
    
    def test_submit_quote_request_hazardous(self):
        """Test quote request with hazardous goods flag"""
        unique_id = str(uuid.uuid4())[:8]
        payload = {
            "name": f"TEST_Hazmat_{unique_id}",
            "email": f"hazmat_{unique_id}@example.com",
            "phone": "+49 123 456789",
            "pickup_address": "Chemiestraße 10, 24539 Neumünster",
            "delivery_address": "Industrieweg 20, 20095 Hamburg",
            "service_type": "gefahrgut",
            "is_hazardous": True,
            "additional_info": "ADR Class 3 - Flammable liquids",
            "language": "de"
        }
        
        response = requests.post(f"{BASE_URL}/api/quote", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["is_hazardous"] == True
        assert data["service_type"] == "gefahrgut"
        print(f"Hazardous quote request passed: {data['id']}")
    
    def test_submit_quote_request_minimal(self):
        """Test quote request with minimal required fields"""
        unique_id = str(uuid.uuid4())[:8]
        payload = {
            "name": f"TEST_MinQuote_{unique_id}",
            "email": f"minquote_{unique_id}@example.com",
            "phone": "+49 123 456789",
            "pickup_address": "Start Address",
            "delivery_address": "End Address",
            "service_type": "kurierdienste"
        }
        
        response = requests.post(f"{BASE_URL}/api/quote", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert data["name"] == payload["name"]
        print(f"Minimal quote request passed: {data['id']}")
    
    def test_submit_quote_request_missing_required(self):
        """Test quote request with missing required fields"""
        payload = {
            "name": "Test User",
            "email": "test@example.com"
            # Missing phone, pickup_address, delivery_address, service_type
        }
        
        response = requests.post(f"{BASE_URL}/api/quote", json=payload)
        assert response.status_code == 422  # Validation error
        print("Missing required fields validation passed")
    
    def test_get_quote_requests(self):
        """Test getting all quote requests (admin endpoint)"""
        response = requests.get(f"{BASE_URL}/api/quote")
        assert response.status_code == 200
        
        data = response.json()
        assert isinstance(data, list)
        print(f"Get quote requests passed: {len(data)} quotes found")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
