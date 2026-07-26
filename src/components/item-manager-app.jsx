import "./item-manager-app.css"
import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager() {
  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: ""
  });
  
  // You must use this ref for the item name input
  const itemName = useRef(null);

  // Available categories
  const categories = [
    { value: "Stationary", label: "Stationary", icon: stationaryLogo },
    { value: "Kitchenware", label: "Kitchenware", icon: kitchenwareLogo },
    { value: "Appliance", label: "Appliance", icon: applianceLogo }
  ];

  // Get next ID
  const getNextId = () => {
    if (items.length === 0) return 1;
    const maxId = Math.max(...items.map(item => item.id));
    return maxId + 1;
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    setErrorMsg("");
  };

  // Validate form data
  const validateForm = () => {
    const { name, category, price } = formData;
    
    // Check if name is empty
    if (!name.trim()) {
      setErrorMsg("Item name must not be empty");
      itemName.current?.focus();
      return false;
    }
    
    // Check for duplicate name (case insensitive)
    const isDuplicate = items.some(item => 
      item.name.toLowerCase() === name.toLowerCase()
    );
    if (isDuplicate) {
      setErrorMsg("Item must not be duplicated");
      itemName.current?.focus();
      return false;
    }
    
    // Check if category is selected
    if (!category) {
      setErrorMsg("Please select a category");
      return false;
    }
    
    // Check if price is valid
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum < 0) {
      setErrorMsg("Price must not be less than 0");
      return false;
    }
    
    return true;
  };

  // Handle add item
  const handleAddItem = () => {
    if (!validateForm()) return;
    
    const newItem = {
      id: getNextId(),
      name: formData.name.trim(),
      category: formData.category,
      price: parseFloat(formData.price)
    };
    
    setItems([...items, newItem]);
    
    // Reset form
    setFormData({
      name: "",
      category: "",
      price: ""
    });
    setErrorMsg("");
  };

  // Handle delete item
  const handleDeleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.icon : "";
  };

  // Get category label
  const getCategoryLabel = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/* Existing items */}
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <img 
                    src={getCategoryIcon(item.category)} 
                    alt={getCategoryLabel(item.category)}
                    style={{ width: '24px', height: '24px', verticalAlign: 'middle' }}
                  />
                </td>
                <td>฿{item.price.toFixed(2)}</td>
                <td>
                  <button 
                    onClick={() => handleDeleteItem(item.id)}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      cursor: 'pointer',
                      padding: '4px'
                    }}
                  >
                    <img 
                      src={deleteLogo} 
                      alt="Delete" 
                      style={{ width: '20px', height: '20px' }}
                    />
                  </button>
                </td>
              </tr>
            ))}
            
            {/* Form row - LAST row in the table */}
            <tr>
              <td>New</td>
              <td>
                <input
                  ref={itemName}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Item name"
                  style={{ 
                    width: '100%', 
                    padding: '4px',
                    boxSizing: 'border-box'
                  }}
                />
              </td>
              <td>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  style={{ 
                    width: '100%', 
                    padding: '4px',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  style={{ 
                    width: '100%', 
                    padding: '4px',
                    boxSizing: 'border-box'
                  }}
                />
              </td>
              <td>
                <button
                  onClick={handleAddItem}
                  style={{ 
                    padding: '6px 12px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Add Item
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message" style={{ 
        color: 'red', 
        marginTop: '10px',
        minHeight: '20px'
      }}>
        {errorMsg}
      </div>
    </>
  );
}

export default ItemManager;