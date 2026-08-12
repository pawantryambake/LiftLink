import React, { useState } from 'react';
import { 
  Plus, 
  Download, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  X, 
  Package, 
  AlertTriangle, 
  CheckCircle2, 
  CheckCircle,
  ShoppingBag 
} from 'lucide-react';
import { Button, Input, Badge } from '../../components/common';

export const Products = () => {
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Mock Products Database
  const [products, setProducts] = useState([
    {
      id: 'p-1',
      name: 'Whey Protein Isolate (1kg)',
      category: 'Supplements',
      brand: 'Optimum Nutrition',
      price: 3499,
      stock: 45,
      description: 'Ultra-pure whey protein isolate for muscle recovery.',
      image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-2',
      name: 'Creatine Monohydrate (250g)',
      category: 'Supplements',
      brand: 'MuscleBlaze',
      price: 999,
      stock: 12,
      description: 'Micronized creatine monohydrate for strength & power.',
      image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-3',
      name: 'Pre-Workout Vol. 2 (300g)',
      category: 'Supplements',
      brand: 'Cellucor C4',
      price: 2499,
      stock: 4,
      description: 'High energy pre-workout booster with beta-alanine.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-4',
      name: 'BCAA Energy Complex (30 Servings)',
      category: 'Supplements',
      brand: 'Scivation XTEND',
      price: 1899,
      stock: 0,
      description: 'Intra-workout hydration and amino recovery catalyst.',
      image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-5',
      name: 'Leather Weightlifting Belt',
      category: 'Accessories',
      brand: 'Alpha Power',
      price: 1499,
      stock: 25,
      description: 'Heavy-duty double-prong leather lifting belt for spine support.',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-6',
      name: 'Premium Shaker Bottle (700ml)',
      category: 'Accessories',
      brand: 'LiftLink Brand',
      price: 499,
      stock: 65,
      description: 'BPA-free leakproof protein shaker with blender ball.',
      image: 'https://images.unsplash.com/photo-1593079376534-53d100c898b5?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-7',
      name: 'Alpha Dry-Fit Gym T-Shirt',
      category: 'Apparel',
      brand: 'LiftLink Athletic',
      price: 899,
      stock: 30,
      description: 'Sweat-wicking lightweight athletic training t-shirt.',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-8',
      name: 'Pro Lifting Gloves (Pair)',
      category: 'Accessories',
      brand: 'Harbinger',
      price: 799,
      stock: 3,
      description: 'Padded leather gym gloves with wrist support strap.',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-9',
      name: 'Latex Resistance Bands Set',
      category: 'Accessories',
      brand: 'TheraBand',
      price: 699,
      stock: 18,
      description: 'Set of 5 resistance loop bands for warm-up and rehab exercises.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=150&h=150&q=80'
    },
    {
      id: 'p-10',
      name: 'Stainless Steel Water Bottle',
      category: 'Accessories',
      brand: 'Milton',
      price: 599,
      stock: 0,
      description: 'Vacuum insulated dual-walled stainless steel flask.',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=150&h=150&q=80'
    }
  ]);

  // Modal Control States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [activeProduct, setActiveProduct] = useState(null);

  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');

  // Input states for Modal Forms
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Supplements');
  const [formBrand, setFormBrand] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formStock, setFormStock] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formDescription, setFormDescription] = useState('');

  // Stock Status Helpers
  const getProductStatus = (stock) => {
    if (stock === 0) return { label: 'Out of Stock', color: 'text-red-600 bg-red-50 border-red-100' };
    if (stock <= 5) return { label: 'Low Stock', color: 'text-amber-600 bg-amber-50 border-amber-100' };
    return { label: 'In Stock', color: 'text-emerald-600 bg-emerald-50 border-emerald-100' };
  };

  // Calculations for KPI Cards
  const totalProducts = products.length;
  const inStockCount = products.filter(p => p.stock > 5).length;
  const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 5).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  // Filter Logic
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    
    const matchesStock = stockFilter === 'All' || 
                         (stockFilter === 'InStock' && p.stock > 5) ||
                         (stockFilter === 'LowStock' && p.stock > 0 && p.stock <= 5) ||
                         (stockFilter === 'OutOfStock' && p.stock === 0);

    return matchesSearch && matchesCategory && matchesStock;
  });

  // Modal Save Handler
  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formName || !formPrice || formStock === '') {
      showToast("Please fill all required inputs.");
      return;
    }

    const payload = {
      name: formName,
      category: formCategory,
      brand: formBrand || 'Generic',
      price: parseFloat(formPrice),
      stock: parseInt(formStock),
      description: formDescription || '',
      image: formImage || 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=150&h=150&q=80'
    };

    if (modalMode === 'add') {
      const newProduct = {
        ...payload,
        id: `p-${Date.now()}`
      };
      setProducts(prev => [newProduct, ...prev]);
      showToast(`Added product "${formName}" to inventory.`);
    } else if (modalMode === 'edit' && activeProduct) {
      setProducts(prev => prev.map(p => p.id === activeProduct.id ? { ...p, ...payload } : p));
      showToast(`Updated product "${formName}".`);
    }

    setIsModalOpen(false);
    resetForm();
  };

  const handleOpenAddModal = () => {
    setModalMode('add');
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setModalMode('edit');
    setActiveProduct(product);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormBrand(product.brand);
    setFormPrice(product.price.toString());
    setFormStock(product.stock.toString());
    setFormImage(product.image);
    setFormDescription(product.description);
    setIsModalOpen(true);
  };

  const handleOpenViewModal = (product) => {
    setModalMode('view');
    setActiveProduct(product);
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast("Product removed from inventory.");
  };

  const resetForm = () => {
    setFormName('');
    setFormCategory('Supplements');
    setFormBrand('');
    setFormPrice('');
    setFormStock('');
    setFormImage('');
    setFormDescription('');
    setActiveProduct(null);
  };

  return (
    <div className="space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}
      
      {/* 1. HEADER SECTION & TOP ACTIONS */}
      <div className="flex flex-col justify-between items-start gap-4 border-b border-gray-200 pb-8 sm:flex-row sm:items-center">
        <div className="text-left space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Stock matrix</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            PRODUCTS
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Manage supplements and gym accessories available in your gym.
          </p>
        </div>

        <div className="flex gap-3 font-heading">
          <Button 
            onClick={handleOpenAddModal}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all duration-300"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Product</span>
          </Button>
          <Button 
            onClick={() => showToast("Exporting product inventory ledger...")}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Inventory</span>
          </Button>
        </div>
      </div>

      {/* 2. SUMMARY KPI STATS CARDS */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Products', count: totalProducts, sub: 'Registered offerings', icon: <ShoppingBag className="h-4.5 w-4.5" /> },
          { label: 'Products In Stock', count: inStockCount, sub: 'Optimal volume levels', icon: <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" /> },
          { label: 'Low Stock Alerts', count: lowStockCount, sub: 'Critical count limit (≤5)', icon: <AlertTriangle className="h-4.5 w-4.5 text-amber-500" /> },
          { label: 'Out of Stock', count: outOfStockCount, sub: 'Needs replacement prompt', icon: <Package className="h-4.5 w-4.5 text-red-500" /> }
        ].map((stat, idx) => (
          <div key={idx} className="border border-[#E5E5E5] bg-white rounded-[16px] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#242428] shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center text-gray-400 mb-2">
              <span className="text-[9px] font-extrabold uppercase tracking-widest font-mono text-gray-500">{stat.label}</span>
              <div className="p-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] rounded-[8px] flex items-center justify-center">{stat.icon}</div>
            </div>
            <h3 className="text-3xl font-black font-heading text-[#242428] tracking-wide">{stat.count}</h3>
            <span className="text-[9.5px] text-gray-400 font-mono block mt-1">{stat.sub}</span>
          </div>
        ))}
      </div>

      {/* 3. SEARCH & INTERACTIVE FILTERS BAR */}
      <div className="bg-white border border-[#E5E5E5] rounded-[16px] p-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#242428]">
        
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by product name, brand..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-[#E5E5E5] focus:border-[#242428] pl-9.5 pr-4 py-2.5 rounded-[8px] outline-none text-xs font-sans placeholder-gray-400 bg-white"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center space-x-1.5">
            <span className="text-gray-400 text-[9px] font-mono">Category:</span>
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)} 
              className="border border-[#E5E5E5] rounded-md p-2 bg-white outline-none cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Supplements">Supplements</option>
              <option value="Accessories">Accessories</option>
              <option value="Apparel">Apparel</option>
            </select>
          </div>

          <div className="flex items-center space-x-1.5">
            <span className="text-gray-400 text-[9px] font-mono">Availability:</span>
            <select 
              value={stockFilter} 
              onChange={(e) => setStockFilter(e.target.value)} 
              className="border border-[#E5E5E5] rounded-md p-2 bg-white outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="InStock">In Stock</option>
              <option value="LowStock">Low Stock</option>
              <option value="OutOfStock">Out of Stock</option>
            </select>
          </div>
        </div>

      </div>

      {/* 4. PRODUCT LEDGER TABLE */}
      <div className="bg-white border border-[#E5E5E5] rounded-[24px] overflow-hidden shadow-sm text-left">
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E5E5E5] bg-gray-50/50 text-gray-400 font-mono uppercase text-[9px] tracking-widest">
                <th className="py-4.5 px-6 font-extrabold text-left w-16">Image</th>
                <th className="py-4.5 px-4 font-extrabold text-left">Product Details</th>
                <th className="py-4.5 px-4 font-extrabold text-left">Category</th>
                <th className="py-4.5 px-4 font-extrabold text-left">Brand</th>
                <th className="py-4.5 px-4 font-extrabold text-left">Price (INR)</th>
                <th className="py-4.5 px-4 font-extrabold text-left">Stock Quantity</th>
                <th className="py-4.5 px-4 font-extrabold text-left">Status</th>
                <th className="py-4.5 px-6 font-extrabold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => {
                const statusMeta = getProductStatus(p.stock);
                return (
                  <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                    
                    {/* Image */}
                    <td className="py-4 px-6">
                      <div className="h-10 w-10 rounded-[6px] border border-gray-200 overflow-hidden bg-gray-50">
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                      </div>
                    </td>

                    {/* Name */}
                    <td className="py-4 px-4 font-bold text-[#242428]">{p.name}</td>
                    
                    {/* Category */}
                    <td className="py-4 px-4 text-gray-500 uppercase text-[9.5px] font-mono tracking-wider">{p.category}</td>
                    
                    {/* Brand */}
                    <td className="py-4 px-4 text-[#242428] font-medium">{p.brand}</td>
                    
                    {/* Price */}
                    <td className="py-4 px-4 font-bold text-[#242428] font-mono">₹{p.price.toLocaleString()}</td>
                    
                    {/* Stock */}
                    <td className="py-4 px-4 font-bold text-gray-500 font-mono">{p.stock} units</td>
                    
                    {/* Status Badge */}
                    <td className="py-4 px-4">
                      <Badge variant="outline" className={`font-mono text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 border ${statusMeta.color}`}>
                        {statusMeta.label}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right font-heading text-[9px] font-bold uppercase tracking-widest">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleOpenViewModal(p)}
                          className="p-1.5 border border-gray-200 hover:border-black rounded text-gray-400 hover:text-black transition-colors"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button 
                          onClick={() => handleOpenEditModal(p)}
                          className="p-1.5 border border-gray-200 hover:border-black rounded text-gray-400 hover:text-black transition-colors"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 border border-red-100 hover:border-red-200 bg-red-50/50 hover:bg-red-50 rounded text-red-600 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-xs font-mono text-gray-400 uppercase tracking-widest bg-white">
                    No matching inventory products found in stock scope
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. ADD / EDIT / VIEW PRODUCT MODAL DIALOG */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] max-w-lg w-full p-6 lg:p-8 space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 text-left">
            
            {/* Close Button */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-1 text-gray-400 hover:text-black transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Title */}
            <div className="border-b border-gray-100 pb-3">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Inventory portal</span>
              <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">
                {modalMode === 'add' ? 'Add Product' : modalMode === 'edit' ? 'Edit Product' : 'Product Details'}
              </h3>
            </div>

            {/* VIEW ONLY STATE DETAILS */}
            {modalMode === 'view' && activeProduct && (
              <div className="space-y-6 text-xs text-left">
                <div className="flex gap-4 items-center">
                  <div className="h-20 w-20 rounded-[8px] border border-gray-200 overflow-hidden bg-gray-50 flex-shrink-0">
                    <img src={activeProduct.image} alt={activeProduct.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#242428]">{activeProduct.name}</h4>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mt-1">{activeProduct.brand} &bull; {activeProduct.category}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 font-sans">
                  <div>
                    <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest font-mono block">Retail Price</span>
                    <span className="text-sm font-bold text-[#242428] mt-0.5 block">₹{activeProduct.price}</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest font-mono block">Inventory Stock</span>
                    <span className="text-sm font-bold text-[#242428] mt-0.5 block">{activeProduct.stock} Units</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest font-mono block">Product Description</span>
                  <p className="text-gray-500 mt-1 leading-relaxed leading-normal">{activeProduct.description || 'No additional specifications registered.'}</p>
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-100 font-heading text-[9px] font-bold uppercase tracking-widest">
                  <Button 
                    onClick={() => setIsModalOpen(false)}
                    className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] py-1.5 px-6 rounded transition-colors"
                  >
                    Close
                  </Button>
                </div>
              </div>
            )}

            {/* ADD / EDIT FORM STATE */}
            {modalMode !== 'view' && (
              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Input 
                      label="Product Name *" 
                      value={formName} 
                      onChange={(e) => setFormName(e.target.value)} 
                      placeholder="e.g. Whey Protein Isolate (1kg)"
                      className="h-10 rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Category</label>
                    <select 
                      value={formCategory} 
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-10.5 text-xs px-3 font-medium bg-white outline-none"
                    >
                      <option value="Supplements">Supplements</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Apparel">Apparel</option>
                    </select>
                  </div>

                  <Input 
                    label="Brand Name" 
                    value={formBrand} 
                    onChange={(e) => setFormBrand(e.target.value)} 
                    placeholder="e.g. Optimum Nutrition"
                    className="h-10 rounded-[6px]"
                  />

                  <Input 
                    label="Price (INR) *" 
                    type="number" 
                    value={formPrice} 
                    onChange={(e) => setFormPrice(e.target.value)} 
                    placeholder="e.g. 3499"
                    className="h-10 rounded-[6px]"
                  />

                  <Input 
                    label="Stock Quantity *" 
                    type="number" 
                    value={formStock} 
                    onChange={(e) => setFormStock(e.target.value)} 
                    placeholder="e.g. 45"
                    className="h-10 rounded-[6px]"
                  />

                  <div className="sm:col-span-2">
                    <Input 
                      label="Product Image URL" 
                      value={formImage} 
                      onChange={(e) => setFormImage(e.target.value)} 
                      placeholder="https://images.unsplash.com/..."
                      className="h-10 rounded-[6px]"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Description</label>
                    <textarea 
                      rows="3"
                      value={formDescription} 
                      onChange={(e) => setFormDescription(e.target.value)} 
                      placeholder="Product details and packaging details..."
                      className="w-full border border-[#E5E5E5] focus:border-[#242428] p-3 rounded-[6px] text-xs font-sans outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 border-t border-gray-100 pt-5 font-heading text-[9px] font-bold uppercase tracking-widest">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="border border-[#E5E5E5] hover:border-black bg-white py-1.5 px-5 rounded transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] py-1.5 px-7 rounded transition-colors"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default Products;
