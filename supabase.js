// Supabase client configuration
const SUPABASE_URL = 'https://clohtnvtpnkgaqtexnzd.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your actual anon key

// Create Supabase client
const supabaseClient = {
    url: SUPABASE_URL,
    key: SUPABASE_ANON_KEY,
    
    // Fetch data from Supabase REST API
    async fetch(endpoint, options = {}) {
        const url = `${this.url}/rest/v1/${endpoint}`;
        const headers = {
            'apikey': this.key,
            'Authorization': `Bearer ${this.key}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal',
            ...options.headers
        };
        
        const response = await fetch(url, { ...options, headers });
        
        if (!response.ok) {
            throw new Error(`Supabase error: ${response.status} ${response.statusText}`);
        }
        
        return response.json();
    },
    
    // Get all services
    async getServices() {
        return this.fetch('services?select=*');
    },
    
    // Get all freelancers (users with freelancer role)
    async getFreelancers() {
        return this.fetch("users?select=*&role=eq.freelancer");
    },
    
    // Get all jobs
    async getJobs() {
        return this.fetch('jobs?select=*');
    },
    
    // Get services by category
    async getServicesByCategory(categoryId) {
        return this.fetch(`services?select=*&category_id=eq.${categoryId}`);
    },
    
    // Search services
    async searchServices(query) {
        return this.fetch(`services?select=*&title=ilike.%${query}%`);
    },
    
    // Create a new service
    async createService(service) {
        return this.fetch('services', {
            method: 'POST',
            headers: { 'Prefer': 'return=representation' },
            body: JSON.stringify(service)
        });
    },
    
    // Create a new job
    async createJob(job) {
        return this.fetch('jobs', {
            method: 'POST',
            headers: { 'Prefer': 'return=representation' },
            body: JSON.stringify(job)
        });
    },
    
    // Create a new user
    async createUser(user) {
        return this.fetch('users', {
            method: 'POST',
            headers: { 'Prefer': 'return=representation' },
            body: JSON.stringify(user)
        });
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = supabaseClient;
}