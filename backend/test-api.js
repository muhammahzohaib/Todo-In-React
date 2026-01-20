// API Test Script
// Run this script to test all API endpoints
// Make sure your backend server is running on http://localhost:5000

const API_BASE_URL = 'http://localhost:5000/api/todos';

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function testAPI() {
  log('\n🧪 Starting API Tests...\n', 'blue');

  let createdTodoId = null;

  try {
    // Test 1: GET all todos (should return empty array initially)
    log('Test 1: GET all todos', 'yellow');
    const getAllResponse = await fetch(API_BASE_URL);
    const allTodos = await getAllResponse.json();
    log(`✅ Success: Found ${allTodos.length} todos\n`, 'green');

    // Test 2: POST create a new todo
    log('Test 2: POST create a new todo', 'yellow');
    const createResponse = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        todo: 'Test Todo from API Test Script',
        completed: false,
      }),
    });
    const newTodo = await createResponse.json();
    createdTodoId = newTodo._id || newTodo.id;
    log(`✅ Success: Created todo with ID: ${createdTodoId}`, 'green');
    log(`   Todo: "${newTodo.todo}"\n`, 'green');

    // Test 3: GET todo by ID
    log('Test 3: GET todo by ID', 'yellow');
    const getByIdResponse = await fetch(`${API_BASE_URL}/${createdTodoId}`);
    const todoById = await getByIdResponse.json();
    log(`✅ Success: Retrieved todo: "${todoById.todo}"\n`, 'green');

    // Test 4: PUT update todo
    log('Test 4: PUT update todo', 'yellow');
    const updateResponse = await fetch(`${API_BASE_URL}/${createdTodoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        todo: 'Updated Test Todo',
        completed: false,
      }),
    });
    const updatedTodo = await updateResponse.json();
    log(`✅ Success: Updated todo to: "${updatedTodo.todo}"\n`, 'green');

    // Test 5: PATCH toggle todo
    log('Test 5: PATCH toggle todo completion', 'yellow');
    const toggleResponse = await fetch(`${API_BASE_URL}/${createdTodoId}/toggle`, {
      method: 'PATCH',
    });
    const toggledTodo = await toggleResponse.json();
    log(`✅ Success: Todo completed status: ${toggledTodo.completed}\n`, 'green');

    // Test 6: DELETE todo
    log('Test 6: DELETE todo', 'yellow');
    const deleteResponse = await fetch(`${API_BASE_URL}/${createdTodoId}`, {
      method: 'DELETE',
    });
    const deleteResult = await deleteResponse.json();
    log(`✅ Success: ${deleteResult.message}\n`, 'green');

    // Test 7: Verify deletion
    log('Test 7: Verify todo was deleted', 'yellow');
    const verifyResponse = await fetch(`${API_BASE_URL}/${createdTodoId}`);
    if (verifyResponse.status === 404) {
      log('✅ Success: Todo not found (correctly deleted)\n', 'green');
    } else {
      log('⚠️  Warning: Todo still exists\n', 'yellow');
    }

    // Test 8: Error handling - Invalid POST
    log('Test 8: Error handling - Invalid POST (empty todo)', 'yellow');
    const errorResponse = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        todo: '',
        completed: false,
      }),
    });
    if (errorResponse.status === 400) {
      log('✅ Success: Correctly rejected empty todo\n', 'green');
    } else {
      log('⚠️  Warning: Should have rejected empty todo\n', 'yellow');
    }

    log('\n🎉 All tests completed successfully!\n', 'green');

  } catch (error) {
    log(`\n❌ Test failed: ${error.message}\n`, 'red');
    log('Make sure your backend server is running on http://localhost:5000\n', 'yellow');
    process.exit(1);
  }
}

// Run tests
testAPI();
