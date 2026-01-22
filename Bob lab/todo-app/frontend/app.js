// ===== Configuration =====
const API_BASE_URL = 'http://localhost:5000/api';

// ===== State Management =====
let todos = [];
let currentFilter = 'all';
let todoToDelete = null;

// ===== DOM Elements =====
const elements = {
    todoForm: document.getElementById('todoForm'),
    todoTitle: document.getElementById('todoTitle'),
    todoDescription: document.getElementById('todoDescription'),
    todoList: document.getElementById('todoList'),
    emptyState: document.getElementById('emptyState'),
    loadingSpinner: document.getElementById('loadingSpinner'),
    errorMessage: document.getElementById('errorMessage'),
    errorText: document.getElementById('errorText'),
    successMessage: document.getElementById('successMessage'),
    successText: document.getElementById('successText'),
    totalTodos: document.getElementById('totalTodos'),
    completedTodos: document.getElementById('completedTodos'),
    pendingTodos: document.getElementById('pendingTodos'),
    filterTabs: document.querySelectorAll('.filter-tab'),
    deleteModal: document.getElementById('deleteModal'),
    confirmDelete: document.getElementById('confirmDelete'),
    cancelDelete: document.getElementById('cancelDelete'),
    modalClose: document.getElementById('modalClose')
};

// ===== Utility Functions =====

/**
 * Show loading spinner
 */
function showLoading() {
    elements.loadingSpinner.classList.remove('hidden');
    elements.emptyState.classList.add('hidden');
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    elements.loadingSpinner.classList.add('hidden');
}

/**
 * Show error message
 */
function showError(message) {
    elements.errorText.textContent = message;
    elements.errorMessage.classList.remove('hidden');
    setTimeout(() => {
        elements.errorMessage.classList.add('hidden');
    }, 5000);
}

/**
 * Show success message
 */
function showSuccess(message) {
    elements.successText.textContent = message;
    elements.successMessage.classList.remove('hidden');
    setTimeout(() => {
        elements.successMessage.classList.add('hidden');
    }, 3000);
}

/**
 * Format date to readable string
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
        if (diffHours === 0) {
            const diffMinutes = Math.floor(diffTime / (1000 * 60));
            return diffMinutes <= 1 ? 'Just now' : `${diffMinutes} minutes ago`;
        }
        return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
    } else if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else {
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

/**
 * Update statistics
 */
function updateStats() {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    
    elements.totalTodos.textContent = total;
    elements.completedTodos.textContent = completed;
    elements.pendingTodos.textContent = pending;
}

/**
 * Filter todos based on current filter
 */
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(todo => !todo.completed);
        case 'completed':
            return todos.filter(todo => todo.completed);
        default:
            return todos;
    }
}

// ===== API Functions =====

/**
 * Fetch all todos from API
 */
async function fetchTodos() {
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/todos`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch todos');
        }
        
        const data = await response.json();
        
        if (data.success) {
            todos = data.data;
            renderTodos();
            updateStats();
        } else {
            throw new Error(data.error || 'Failed to fetch todos');
        }
    } catch (error) {
        console.error('Error fetching todos:', error);
        showError('Failed to load tasks. Please check if the backend server is running.');
    } finally {
        hideLoading();
    }
}

/**
 * Create a new todo
 */
async function createTodo(title, description) {
    try {
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title.trim(),
                description: description.trim(),
                completed: false
            })
        });
        
        const data = await response.json();
        
        if (!response.ok || !data.success) {
            throw new Error(data.error || 'Failed to create todo');
        }
        
        todos.unshift(data.data);
        renderTodos();
        updateStats();
        showSuccess('Task created successfully!');
        
        // Reset form
        elements.todoForm.reset();
        elements.todoTitle.focus();
        
    } catch (error) {
        console.error('Error creating todo:', error);
        showError(error.message || 'Failed to create task');
    }
}

/**
 * Update todo completion status
 */
async function toggleTodoComplete(id, completed) {
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed })
        });
        
        const data = await response.json();
        
        if (!response.ok || !data.success) {
            throw new Error(data.error || 'Failed to update todo');
        }
        
        const todoIndex = todos.findIndex(t => t.id === id);
        if (todoIndex !== -1) {
            todos[todoIndex] = data.data;
            renderTodos();
            updateStats();
            showSuccess(completed ? 'Task completed!' : 'Task marked as active');
        }
        
    } catch (error) {
        console.error('Error updating todo:', error);
        showError(error.message || 'Failed to update task');
        // Revert checkbox state
        await fetchTodos();
    }
}

/**
 * Delete a todo
 */
async function deleteTodo(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (!response.ok || !data.success) {
            throw new Error(data.error || 'Failed to delete todo');
        }
        
        todos = todos.filter(t => t.id !== id);
        renderTodos();
        updateStats();
        showSuccess('Task deleted successfully!');
        
    } catch (error) {
        console.error('Error deleting todo:', error);
        showError(error.message || 'Failed to delete task');
    }
}

// ===== Render Functions =====

/**
 * Create todo item HTML
 */
function createTodoElement(todo) {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    li.dataset.id = todo.id;
    
    const hasDescription = todo.description && todo.description.trim() !== '';
    
    li.innerHTML = `
        <div class="todo-header">
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.completed ? 'checked' : ''}
                data-id="${todo.id}"
            >
            <div class="todo-content">
                <div class="todo-title">${escapeHtml(todo.title)}</div>
                ${hasDescription ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                <div class="todo-meta">
                    <span class="todo-date">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 1rem; height: 1rem;">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        ${formatDate(todo.created_at)}
                    </span>
                </div>
            </div>
            <div class="todo-actions">
                ${!todo.completed ? `
                    <button class="action-btn btn-complete" data-id="${todo.id}" title="Mark as complete">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </button>
                ` : ''}
                <button class="action-btn btn-delete" data-id="${todo.id}" title="Delete task">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
                    </svg>
                </button>
            </div>
        </div>
    `;
    
    return li;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Render all todos
 */
function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    elements.todoList.innerHTML = '';
    
    if (filteredTodos.length === 0) {
        elements.emptyState.classList.remove('hidden');
        elements.todoList.classList.add('hidden');
    } else {
        elements.emptyState.classList.add('hidden');
        elements.todoList.classList.remove('hidden');
        
        filteredTodos.forEach(todo => {
            const todoElement = createTodoElement(todo);
            elements.todoList.appendChild(todoElement);
        });
    }
}

// ===== Modal Functions =====

/**
 * Show delete confirmation modal
 */
function showDeleteModal(id) {
    todoToDelete = id;
    elements.deleteModal.classList.remove('hidden');
}

/**
 * Hide delete confirmation modal
 */
function hideDeleteModal() {
    todoToDelete = null;
    elements.deleteModal.classList.add('hidden');
}

/**
 * Confirm delete action
 */
async function confirmDeleteAction() {
    if (todoToDelete) {
        await deleteTodo(todoToDelete);
        hideDeleteModal();
    }
}

// ===== Event Listeners =====

/**
 * Form submit handler
 */
elements.todoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = elements.todoTitle.value.trim();
    const description = elements.todoDescription.value.trim();
    
    if (!title) {
        showError('Please enter a task title');
        return;
    }
    
    if (title.length > 200) {
        showError('Title must be 200 characters or less');
        return;
    }
    
    await createTodo(title, description);
});

/**
 * Todo list event delegation
 */
elements.todoList.addEventListener('click', async (e) => {
    const target = e.target.closest('button, input[type="checkbox"]');
    if (!target) return;
    
    const id = parseInt(target.dataset.id);
    
    if (target.classList.contains('todo-checkbox')) {
        await toggleTodoComplete(id, target.checked);
    } else if (target.classList.contains('btn-complete')) {
        await toggleTodoComplete(id, true);
    } else if (target.classList.contains('btn-delete')) {
        showDeleteModal(id);
    }
});

/**
 * Filter tabs event listeners
 */
elements.filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Update active tab
        elements.filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update filter and render
        currentFilter = tab.dataset.filter;
        renderTodos();
    });
});

/**
 * Modal event listeners
 */
elements.confirmDelete.addEventListener('click', confirmDeleteAction);
elements.cancelDelete.addEventListener('click', hideDeleteModal);
elements.modalClose.addEventListener('click', hideDeleteModal);

// Close modal on backdrop click
elements.deleteModal.addEventListener('click', (e) => {
    if (e.target === elements.deleteModal) {
        hideDeleteModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !elements.deleteModal.classList.contains('hidden')) {
        hideDeleteModal();
    }
});

// ===== Initialization =====

/**
 * Initialize the application
 */
async function init() {
    console.log('Initializing Todo App...');
    console.log('API Base URL:', API_BASE_URL);
    
    // Focus on input field
    elements.todoTitle.focus();
    
    // Fetch initial todos
    await fetchTodos();
    
    console.log('Todo App initialized successfully!');
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===== Service Worker Registration (Optional) =====
// Uncomment to enable offline support
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered:', registration))
            .catch(error => console.log('SW registration failed:', error));
    });
}
*/