#!/usr/bin/env python3
"""
FragranceCraft Backend API Test Suite
Tests all backend endpoints for the FragranceCraft application
"""

import requests
import json
import sys
import os
from datetime import datetime

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading backend URL: {e}")
        return None

BASE_URL = get_backend_url()
if not BASE_URL:
    print("ERROR: Could not get backend URL from frontend/.env")
    sys.exit(1)

API_URL = f"{BASE_URL}/api"
print(f"Testing FragranceCraft API at: {API_URL}")

class FragranceCraftTester:
    def __init__(self):
        self.session = requests.Session()
        self.test_results = []
        self.created_fragrance_id = None
        self.created_cart_item_id = None
        
    def log_test(self, test_name, success, details="", response_data=None):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"   Details: {details}")
        if response_data and not success:
            print(f"   Response: {response_data}")
        
        self.test_results.append({
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        })
        print()
    
    def test_health_check(self):
        """Test GET /api/ - Basic health check"""
        try:
            response = self.session.get(f"{API_URL}/")
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "FragranceCraft" in data["message"]:
                    self.log_test("Health Check", True, f"API is running: {data['message']}")
                    return True
                else:
                    self.log_test("Health Check", False, "Unexpected response format", data)
                    return False
            else:
                self.log_test("Health Check", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Health Check", False, f"Connection error: {str(e)}")
            return False
    
    def test_scent_notes_all(self):
        """Test GET /api/scent-notes - Should return all scent notes"""
        try:
            response = self.session.get(f"{API_URL}/scent-notes")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    # Check if we have notes from all categories
                    categories = set(note.get('category') for note in data)
                    expected_categories = {'top', 'middle', 'base'}
                    if expected_categories.issubset(categories):
                        self.log_test("Get All Scent Notes", True, f"Retrieved {len(data)} notes with all categories")
                        return True
                    else:
                        self.log_test("Get All Scent Notes", False, f"Missing categories. Found: {categories}")
                        return False
                else:
                    self.log_test("Get All Scent Notes", False, "Empty or invalid response", data)
                    return False
            else:
                self.log_test("Get All Scent Notes", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get All Scent Notes", False, f"Error: {str(e)}")
            return False
    
    def test_scent_notes_filtered(self):
        """Test GET /api/scent-notes?category=top - Should return only top notes"""
        try:
            response = self.session.get(f"{API_URL}/scent-notes?category=top")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    # Check if all notes are top notes
                    all_top = all(note.get('category') == 'top' for note in data)
                    if all_top:
                        self.log_test("Get Top Notes Only", True, f"Retrieved {len(data)} top notes")
                        return True
                    else:
                        self.log_test("Get Top Notes Only", False, "Response contains non-top notes")
                        return False
                else:
                    self.log_test("Get Top Notes Only", False, "Empty or invalid response", data)
                    return False
            else:
                self.log_test("Get Top Notes Only", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Top Notes Only", False, f"Error: {str(e)}")
            return False
    
    def test_bottle_designs(self):
        """Test GET /api/bottle-designs - Should return bottle designs"""
        try:
            response = self.session.get(f"{API_URL}/bottle-designs")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    # Check if designs have required fields
                    required_fields = {'id', 'name', 'preview', 'price'}
                    valid_designs = all(required_fields.issubset(design.keys()) for design in data)
                    if valid_designs:
                        self.log_test("Get Bottle Designs", True, f"Retrieved {len(data)} bottle designs")
                        return True
                    else:
                        self.log_test("Get Bottle Designs", False, "Missing required fields in designs")
                        return False
                else:
                    self.log_test("Get Bottle Designs", False, "Empty or invalid response", data)
                    return False
            else:
                self.log_test("Get Bottle Designs", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Bottle Designs", False, f"Error: {str(e)}")
            return False
    
    def test_concentrations(self):
        """Test GET /api/concentrations - Should return concentration levels"""
        try:
            response = self.session.get(f"{API_URL}/concentrations")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    # Check if concentrations have required fields
                    required_fields = {'id', 'name', 'strength', 'price', 'description'}
                    valid_concentrations = all(required_fields.issubset(conc.keys()) for conc in data)
                    if valid_concentrations:
                        self.log_test("Get Concentrations", True, f"Retrieved {len(data)} concentration levels")
                        return True
                    else:
                        self.log_test("Get Concentrations", False, "Missing required fields in concentrations")
                        return False
                else:
                    self.log_test("Get Concentrations", False, "Empty or invalid response", data)
                    return False
            else:
                self.log_test("Get Concentrations", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Concentrations", False, f"Error: {str(e)}")
            return False
    
    def test_label_colors(self):
        """Test GET /api/label-colors - Should return label colors"""
        try:
            response = self.session.get(f"{API_URL}/label-colors")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    # Check if colors have required fields
                    required_fields = {'id', 'name', 'color'}
                    valid_colors = all(required_fields.issubset(color.keys()) for color in data)
                    if valid_colors:
                        self.log_test("Get Label Colors", True, f"Retrieved {len(data)} label colors")
                        return True
                    else:
                        self.log_test("Get Label Colors", False, "Missing required fields in colors")
                        return False
                else:
                    self.log_test("Get Label Colors", False, "Empty or invalid response", data)
                    return False
            else:
                self.log_test("Get Label Colors", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Label Colors", False, f"Error: {str(e)}")
            return False
    
    def test_price_calculation(self):
        """Test POST /api/pricing/calculate - Calculate price for a fragrance"""
        try:
            # Create a realistic fragrance configuration
            price_request = {
                "notes": {
                    "top": ["bergamot", "lemon"],
                    "middle": ["rose", "jasmine"],
                    "base": ["sandalwood", "vanilla"]
                },
                "bottle_design": "classic",
                "concentration": "edp",
                "custom_label": True
            }
            
            response = self.session.post(f"{API_URL}/pricing/calculate", json=price_request)
            if response.status_code == 200:
                data = response.json()
                if "total_price" in data and "breakdown" in data:
                    total_price = data["total_price"]
                    breakdown = data["breakdown"]
                    if isinstance(total_price, (int, float)) and total_price > 0:
                        self.log_test("Price Calculation", True, f"Calculated price: ${total_price:.2f}")
                        return True, data
                    else:
                        self.log_test("Price Calculation", False, "Invalid price calculation", data)
                        return False, None
                else:
                    self.log_test("Price Calculation", False, "Missing required fields in response", data)
                    return False, None
            else:
                self.log_test("Price Calculation", False, f"HTTP {response.status_code}", response.text)
                return False, None
        except Exception as e:
            self.log_test("Price Calculation", False, f"Error: {str(e)}")
            return False, None
    
    def test_create_fragrance(self):
        """Test POST /api/fragrances - Create a new fragrance"""
        try:
            # Create a realistic fragrance
            fragrance_data = {
                "name": "Midnight Garden",
                "notes": {
                    "top": ["bergamot", "lemon"],
                    "middle": ["rose", "jasmine"],
                    "base": ["sandalwood", "vanilla"]
                },
                "bottle_design": "classic",
                "concentration": "edp",
                "label": {
                    "color": "black",
                    "text": "Midnight Garden"
                }
            }
            
            response = self.session.post(f"{API_URL}/fragrances", json=fragrance_data)
            if response.status_code == 200:
                data = response.json()
                required_fields = {'id', 'name', 'notes', 'bottle_design', 'concentration', 'price'}
                if required_fields.issubset(data.keys()):
                    self.created_fragrance_id = data['id']
                    self.log_test("Create Fragrance", True, f"Created fragrance '{data['name']}' with ID: {data['id']}")
                    return True, data
                else:
                    self.log_test("Create Fragrance", False, "Missing required fields in response", data)
                    return False, None
            else:
                self.log_test("Create Fragrance", False, f"HTTP {response.status_code}", response.text)
                return False, None
        except Exception as e:
            self.log_test("Create Fragrance", False, f"Error: {str(e)}")
            return False, None
    
    def test_get_fragrances(self):
        """Test GET /api/fragrances - Get saved fragrances"""
        try:
            response = self.session.get(f"{API_URL}/fragrances")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    if len(data) > 0:
                        # Check if our created fragrance is in the list
                        if self.created_fragrance_id:
                            found_fragrance = any(f.get('id') == self.created_fragrance_id for f in data)
                            if found_fragrance:
                                self.log_test("Get Fragrances", True, f"Retrieved {len(data)} fragrances including created one")
                                return True
                            else:
                                self.log_test("Get Fragrances", False, "Created fragrance not found in list")
                                return False
                        else:
                            self.log_test("Get Fragrances", True, f"Retrieved {len(data)} fragrances")
                            return True
                    else:
                        self.log_test("Get Fragrances", True, "No fragrances found (empty list is valid)")
                        return True
                else:
                    self.log_test("Get Fragrances", False, "Response is not a list", data)
                    return False
            else:
                self.log_test("Get Fragrances", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Fragrances", False, f"Error: {str(e)}")
            return False
    
    def test_add_to_cart(self):
        """Test POST /api/cart - Add fragrance to cart"""
        try:
            if not self.created_fragrance_id:
                self.log_test("Add to Cart", False, "No fragrance ID available for cart test")
                return False
            
            cart_data = {
                "fragrance_id": self.created_fragrance_id,
                "fragrance_name": "Midnight Garden",
                "quantity": 2,
                "unit_price": 150.0,
                "size": "50ml"
            }
            
            response = self.session.post(f"{API_URL}/cart", json=cart_data)
            if response.status_code == 200:
                data = response.json()
                required_fields = {'id', 'fragrance_id', 'fragrance_name', 'quantity', 'unit_price', 'total_price'}
                if required_fields.issubset(data.keys()):
                    self.created_cart_item_id = data['id']
                    expected_total = cart_data['quantity'] * cart_data['unit_price']
                    if data['total_price'] == expected_total:
                        self.log_test("Add to Cart", True, f"Added fragrance to cart with total: ${data['total_price']}")
                        return True
                    else:
                        self.log_test("Add to Cart", False, f"Incorrect total calculation: {data['total_price']} vs {expected_total}")
                        return False
                else:
                    self.log_test("Add to Cart", False, "Missing required fields in response", data)
                    return False
            else:
                self.log_test("Add to Cart", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Add to Cart", False, f"Error: {str(e)}")
            return False
    
    def test_get_cart(self):
        """Test GET /api/cart - Get cart items"""
        try:
            response = self.session.get(f"{API_URL}/cart")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    if len(data) > 0:
                        # Check if our created cart item is in the list
                        if self.created_cart_item_id:
                            found_item = any(item.get('id') == self.created_cart_item_id for item in data)
                            if found_item:
                                self.log_test("Get Cart Items", True, f"Retrieved {len(data)} cart items including added one")
                                return True
                            else:
                                self.log_test("Get Cart Items", False, "Added cart item not found in list")
                                return False
                        else:
                            self.log_test("Get Cart Items", True, f"Retrieved {len(data)} cart items")
                            return True
                    else:
                        self.log_test("Get Cart Items", True, "No cart items found (empty cart is valid)")
                        return True
                else:
                    self.log_test("Get Cart Items", False, "Response is not a list", data)
                    return False
            else:
                self.log_test("Get Cart Items", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_test("Get Cart Items", False, f"Error: {str(e)}")
            return False
    
    def test_full_workflow(self):
        """Test the complete fragrance creation workflow"""
        print("=" * 60)
        print("TESTING FULL FRAGRANCE CREATION WORKFLOW")
        print("=" * 60)
        
        workflow_success = True
        
        # Step 1: Get static data
        print("Step 1: Getting static data...")
        static_data_success = (
            self.test_scent_notes_all() and
            self.test_bottle_designs() and
            self.test_concentrations() and
            self.test_label_colors()
        )
        
        if not static_data_success:
            workflow_success = False
            print("❌ Static data retrieval failed")
        else:
            print("✅ Static data retrieved successfully")
        
        # Step 2: Calculate price
        print("\nStep 2: Calculating price...")
        price_success, price_data = self.test_price_calculation()
        if not price_success:
            workflow_success = False
            print("❌ Price calculation failed")
        else:
            print("✅ Price calculated successfully")
        
        # Step 3: Create fragrance
        print("\nStep 3: Creating fragrance...")
        fragrance_success, fragrance_data = self.test_create_fragrance()
        if not fragrance_success:
            workflow_success = False
            print("❌ Fragrance creation failed")
        else:
            print("✅ Fragrance created successfully")
        
        # Step 4: Add to cart
        print("\nStep 4: Adding to cart...")
        cart_success = self.test_add_to_cart()
        if not cart_success:
            workflow_success = False
            print("❌ Add to cart failed")
        else:
            print("✅ Added to cart successfully")
        
        print("\n" + "=" * 60)
        if workflow_success:
            print("✅ FULL WORKFLOW COMPLETED SUCCESSFULLY")
        else:
            print("❌ WORKFLOW FAILED - CHECK INDIVIDUAL STEPS")
        print("=" * 60)
        
        return workflow_success
    
    def run_all_tests(self):
        """Run all API tests"""
        print("=" * 60)
        print("FRAGRANCECRAFT BACKEND API TEST SUITE")
        print("=" * 60)
        
        # Individual endpoint tests
        tests = [
            ("Health Check", self.test_health_check),
            ("Get All Scent Notes", self.test_scent_notes_all),
            ("Get Filtered Scent Notes", self.test_scent_notes_filtered),
            ("Get Bottle Designs", self.test_bottle_designs),
            ("Get Concentrations", self.test_concentrations),
            ("Get Label Colors", self.test_label_colors),
            ("Price Calculation", lambda: self.test_price_calculation()[0]),
            ("Create Fragrance", lambda: self.test_create_fragrance()[0]),
            ("Get Fragrances", self.test_get_fragrances),
            ("Add to Cart", self.test_add_to_cart),
            ("Get Cart Items", self.test_get_cart)
        ]
        
        passed = 0
        total = len(tests)
        
        for test_name, test_func in tests:
            try:
                if test_func():
                    passed += 1
            except Exception as e:
                self.log_test(test_name, False, f"Test execution error: {str(e)}")
        
        print("=" * 60)
        print(f"INDIVIDUAL TESTS SUMMARY: {passed}/{total} PASSED")
        print("=" * 60)
        
        # Full workflow test
        workflow_success = self.test_full_workflow()
        
        # Final summary
        print("\n" + "=" * 60)
        print("FINAL TEST SUMMARY")
        print("=" * 60)
        print(f"Individual Tests: {passed}/{total} passed")
        print(f"Full Workflow: {'✅ PASS' if workflow_success else '❌ FAIL'}")
        
        overall_success = (passed == total) and workflow_success
        print(f"Overall Result: {'✅ ALL TESTS PASSED' if overall_success else '❌ SOME TESTS FAILED'}")
        print("=" * 60)
        
        return overall_success

if __name__ == "__main__":
    tester = FragranceCraftTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)