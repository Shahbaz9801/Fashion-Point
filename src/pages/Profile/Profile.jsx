// src/pages/Profile/Profile.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    avatar: ''
  });

  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Load user data
    setProfileData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      address: user.address || '',
      avatar: user.avatar || 'https://i.pravatar.cc/150?img=1'
    });

    // Load orders (simulated)
    const savedOrders = localStorage.getItem(`userOrders_${user.id}`);
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    // Load wishlist (simulated)
    const savedWishlist = localStorage.getItem(`userWishlist_${user.id}`);
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData(prev => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async () => {
    if (!profileData.name.trim()) {
      setMessage({ type: 'error', text: 'Name is required' });
      return;
    }

    if (!profileData.email.trim()) {
      setMessage({ type: 'error', text: 'Email is required' });
      return;
    }

    if (!profileData.phone.trim()) {
      setMessage({ type: 'error', text: 'Phone number is required' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const result = await updateProfile(user.id, {
        name: profileData.name,
        email: profileData.email,
        phone: profileData.phone,
        address: profileData.address,
        avatar: profileData.avatar
      });

      if (result.success) {
        setMessage({ 
          type: 'success', 
          text: 'Profile updated successfully!' 
        });
        setEditMode(false);
      } else {
        setMessage({ 
          type: 'error', 
          text: result.message || 'Failed to update profile' 
        });
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'An error occurred. Please try again.' 
      });
    } finally {
      setLoading(false);
      
      // Clear message after 3 seconds
      setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (!user) {
    return null;
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>My Account</h1>
          <p>Welcome back, {user.name}!</p>
        </div>

        <div className="profile-layout">
          {/* Sidebar */}
          <div className="profile-sidebar">
            <div className="user-card">
              <div className="user-avatar">
                <img src={profileData.avatar} alt={user.name} />
                {editMode && (
                  <label className="avatar-upload">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleAvatarChange}
                    />
                    <i className="fas fa-camera"></i>
                  </label>
                )}
              </div>
              <div className="user-info">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <p className="member-since">
                  Member since {formatDate(user.joinedDate)}
                </p>
              </div>
            </div>

            <nav className="profile-nav">
              <button 
                className={`nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <i className="fas fa-user"></i> Profile
              </button>
              <button 
                className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <i className="fas fa-shopping-bag"></i> Orders
                {orders.length > 0 && (
                  <span className="badge">{orders.length}</span>
                )}
              </button>
              <button 
                className={`nav-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
                onClick={() => setActiveTab('wishlist')}
              >
                <i className="fas fa-heart"></i> Wishlist
                {wishlist.length > 0 && (
                  <span className="badge">{wishlist.length}</span>
                )}
              </button>
              <button 
                className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <i className="fas fa-cog"></i> Settings
              </button>
              <button 
                className="nav-btn logout-btn"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="profile-content">
            {message.text && (
              <div className={`message ${message.type}`}>
                <i className={`fas fa-${message.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
                {message.text}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="profile-tab">
                <div className="tab-header">
                  <h2>Personal Information</h2>
                  {!editMode ? (
                    <button 
                      className="edit-btn"
                      onClick={() => setEditMode(true)}
                    >
                      <i className="fas fa-edit"></i> Edit Profile
                    </button>
                  ) : (
                    <div className="action-buttons">
                      <button 
                        className="cancel-btn"
                        onClick={() => {
                          setEditMode(false);
                          setProfileData({
                            name: user.name || '',
                            email: user.email || '',
                            phone: user.phone || '',
                            address: user.address || '',
                            avatar: user.avatar || 'https://i.pravatar.cc/150?img=1'
                          });
                        }}
                      >
                        Cancel
                      </button>
                      <button 
                        className="save-btn"
                        onClick={handleSaveProfile}
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <i className="fas fa-spinner fa-spin"></i>
                            Saving...
                          </>
                        ) : (
                          'Save Changes'
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <div className="profile-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    {editMode ? (
                      <input
                        type="text"
                        name="name"
                        value={profileData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                      />
                    ) : (
                      <p className="profile-value">{user.name}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    {editMode ? (
                      <input
                        type="email"
                        name="email"
                        value={profileData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                      />
                    ) : (
                      <p className="profile-value">{user.email}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    {editMode ? (
                      <input
                        type="tel"
                        name="phone"
                        value={profileData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                      />
                    ) : (
                      <p className="profile-value">{user.phone}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Address</label>
                    {editMode ? (
                      <textarea
                        name="address"
                        value={profileData.address}
                        onChange={handleInputChange}
                        placeholder="Enter your address"
                        rows="3"
                      />
                    ) : (
                      <p className="profile-value">
                        {user.address || 'No address provided'}
                      </p>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Member Since</label>
                    <p className="profile-value">{formatDate(user.joinedDate)}</p>
                  </div>

                  {!editMode && (
                    <div className="account-stats">
                      <div className="stat-card">
                        <i className="fas fa-shopping-bag"></i>
                        <div>
                          <h3>{orders.length}</h3>
                          <p>Total Orders</p>
                        </div>
                      </div>
                      <div className="stat-card">
                        <i className="fas fa-heart"></i>
                        <div>
                          <h3>{wishlist.length}</h3>
                          <p>Wishlist Items</p>
                        </div>
                      </div>
                      <div className="stat-card">
                        <i className="fas fa-calendar-check"></i>
                        <div>
                          <h3>{user.verified ? 'Verified' : 'Not Verified'}</h3>
                          <p>Account Status</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="orders-tab">
                <div className="tab-header">
                  <h2>My Orders</h2>
                </div>

                {orders.length > 0 ? (
                  <div className="orders-list">
                    {orders.map((order, index) => (
                      <div key={index} className="order-card">
                        <div className="order-header">
                          <div>
                            <h3>Order #{order.id}</h3>
                            <p className="order-date">
                              {formatDate(order.date)}
                            </p>
                          </div>
                          <span className={`order-status ${order.status}`}>
                            {order.status}
                          </span>
                        </div>
                        
                        <div className="order-items">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="order-item">
                              <img src={item.image} alt={item.name} />
                              <div className="item-details">
                                <h4>{item.name}</h4>
                                <p>Quantity: {item.quantity}</p>
                              </div>
                              <div className="item-price">${item.price}</div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="order-footer">
                          <div className="order-total">
                            <strong>Total: ${order.total}</strong>
                          </div>
                          <button className="track-btn">
                            <i className="fas fa-shipping-fast"></i> Track Order
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <i className="fas fa-shopping-bag"></i>
                    <h3>No Orders Yet</h3>
                    <p>You haven't placed any orders yet.</p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => navigate('/products')}
                    >
                      Start Shopping
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="wishlist-tab">
                <div className="tab-header">
                  <h2>My Wishlist</h2>
                </div>

                {wishlist.length > 0 ? (
                  <div className="wishlist-grid">
                    {wishlist.map((item, index) => (
                      <div key={index} className="wishlist-item">
                        <div className="item-image">
                          <img src={item.image} alt={item.name} />
                          <button className="remove-btn">
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                        <div className="item-details">
                          <h4>{item.name}</h4>
                          <p className="item-price">{item.price}</p>
                          <button className="add-to-cart-btn">
                            <i className="fas fa-shopping-cart"></i> Add to Cart
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <i className="fas fa-heart"></i>
                    <h3>Your Wishlist is Empty</h3>
                    <p>Save items you like to your wishlist.</p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => navigate('/products')}
                    >
                      Browse Products
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="settings-tab">
                <div className="tab-header">
                  <h2>Account Settings</h2>
                </div>

                <div className="settings-list">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h3>Change Password</h3>
                      <p>Update your account password</p>
                    </div>
                    <button className="setting-btn">
                      <i className="fas fa-key"></i> Change
                    </button>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h3>Notification Preferences</h3>
                      <p>Manage your email and SMS notifications</p>
                    </div>
                    <button className="setting-btn">
                      <i className="fas fa-bell"></i> Manage
                    </button>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h3>Privacy Settings</h3>
                      <p>Control your privacy and data</p>
                    </div>
                    <button className="setting-btn">
                      <i className="fas fa-shield-alt"></i> Settings
                    </button>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h3>Delete Account</h3>
                      <p>Permanently delete your account</p>
                    </div>
                    <button className="setting-btn delete-btn">
                      <i className="fas fa-trash"></i> Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;