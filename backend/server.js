const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock Products Data
const products = [
  { id: 1, name: 'Panadol Advance 500mg', category: 'Medicines', price: 250, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 2, name: 'Cetirizine 10mg Tablets', category: 'Medicines', price: 150, image: 'https://images.unsplash.com/photo-1583947581924-860bda6a5c2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 3, name: 'Nivea Soft Moisturizing Cream', category: 'Personal Care', price: 450, image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 4, name: 'Gillette Mach3 Razor', category: 'Personal Care', price: 1200, image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 5, name: 'Telehealth Consultation', category: 'Consult', price: 1500, image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 6, name: 'Dietitian Appointment', category: 'Consult', price: 2000, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
  { id: 7, name: 'Omron M3 Blood Pressure Monitor', category: 'Medical Gadgets', price: 6500, image: 'https://i.pinimg.com/1200x/06/0b/a1/060ba17b14bf2685f6ab1ca6133f4d1a.jpg' },
  { id: 8, name: 'Digital Thermometer', category: 'Medical Gadgets', price: 800, image: 'https://i.pinimg.com/736x/03/6f/29/036f2960a8c59104dce41c202c2ef704.jpg' },
];

// Mock Blogs Data
const blogs = [
  {
    id: 1,
    title: '5 Tips for Better Sleep Quality',
    category: 'Wellness',
    date: 'Oct 12, 2023',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    excerpt: 'Discover actionable steps to improve your sleep hygiene, from reducing screen time to establishing a consistent bedtime routine.'
  },
  {
    id: 2,
    title: 'Understanding Blood Pressure Readings',
    category: 'Health Guide',
    date: 'Nov 05, 2023',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    excerpt: 'What do those two numbers really mean? Learn how to interpret systolic and diastolic pressure and when to consult a doctor.'
  },
  {
    id: 3,
    title: 'The Truth About Vitamin C Supplements',
    category: 'Nutrition',
    date: 'Dec 02, 2023',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    excerpt: 'Do you really need to take Vitamin C every day? We explore the actual benefits of Vitamin C supplements for your immune system.'
  }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/category/:category', (req, res) => {
  const category = req.params.category;
  const filteredProducts = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  res.json(filteredProducts);
});

app.get('/api/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

app.get('/api/blogs', (req, res) => {
  res.json(blogs);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
