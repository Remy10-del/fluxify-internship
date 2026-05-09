// In-memory database (replace with real DB later)
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 25 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 30 }
];

// GET all users
const getUsers = (req, res) => {
  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
};

// GET single user by ID
const getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${id} not found`
    });
  }
  
  res.status(200).json({
    success: true,
    data: user
  });
};

// POST create new user
const createUser = (req, res) => {
  const { name, email, age } = req.body;
  
  // Validation
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Name and email are required'
    });
  }
  
  const newUser = {
    id: users.length + 1,
    name,
    email,
    age: age || null
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
};

// PUT update entire user
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, age } = req.body;
  
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${id} not found`
    });
  }
  
  users[userIndex] = {
    ...users[userIndex],
    name: name || users[userIndex].name,
    email: email || users[userIndex].email,
    age: age !== undefined ? age : users[userIndex].age
  };
  
  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: users[userIndex]
  });
};

// PATCH partially update user
const patchUser = (req, res) => {
  const id = parseInt(req.params.id);
  const updates = req.body;
  
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${id} not found`
    });
  }
  
  users[userIndex] = {
    ...users[userIndex],
    ...updates
  };
  
  res.status(200).json({
    success: true,
    message: 'User partially updated successfully',
    data: users[userIndex]
  });
};

// DELETE remove user
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${id} not found`
    });
  }
  
  users.splice(userIndex, 1);
  
  res.status(200).json({
    success: true,
    message: `User with ID ${id} deleted successfully`
  });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  patchUser,
  deleteUser
};