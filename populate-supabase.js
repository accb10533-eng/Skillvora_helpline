/**
 * Script to populate sample data in Supabase
 * Run with: node populate-supabase.js
 * 
 * This script uses the Supabase REST API to insert sample data
 */

const SUPABASE_URL = 'https://clohtnvtpnkgaqtexnzd.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your actual anon key

// Sample data for the marketplace
const sampleServices = [
    {
        title: 'Professional Logo Design',
        description: 'I will design a unique and professional logo for your business',
        price: 50,
        rating: 4.9,
        category_id: 1,
        user_id: 1
    },
    {
        title: 'Website Development with React',
        description: 'Full-stack web development using React and Node.js',
        price: 200,
        rating: 4.8,
        category_id: 3,
        user_id: 2
    },
    {
        title: 'Content Writing for Blogs',
        description: 'SEO-optimized blog posts and articles for your website',
        price: 30,
        rating: 4.7,
        category_id: 2,
        user_id: 3
    },
    {
        title: 'Social Media Marketing',
        description: 'Complete social media management and growth strategy',
        price: 100,
        rating: 4.6,
        category_id: 4,
        user_id: 4
    },
    {
        title: 'Video Editing and Production',
        description: 'Professional video editing for YouTube, TikTok, and more',
        price: 75,
        rating: 4.9,
        category_id: 5,
        user_id: 5
    },
    {
        title: 'Music Production and Mixing',
        description: 'Professional music production, mixing and mastering',
        price: 150,
        rating: 4.8,
        category_id: 6,
        user_id: 6
    }
];

const sampleJobs = [
    {
        title: 'E-commerce Website Development',
        description: 'Need a full e-commerce website with payment integration',
        budget: 500,
        job_type: 'fixed',
        user_id: 1
    },
    {
        title: 'Content Writer for Tech Blog',
        description: 'Looking for a technical writer for our software company blog',
        budget: 30,
        job_type: 'hourly',
        user_id: 2
    },
    {
        title: 'Mobile App UI Design',
        description: 'Need modern UI design for a fitness mobile app',
        budget: 300,
        job_type: 'fixed',
        user_id: 3
    }
];

// Function to insert data into Supabase
async function insertData(table, data) {
    const url = `${SUPABASE_URL}/rest/v1/${table}`;
    
    for (const item of data) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'apikey': SUPABASE_ANON_KEY,
                    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation'
                },
                body: JSON.stringify(item)
            });
            
            if (response.ok) {
                console.log(`✓ Inserted into ${table}:`, item.title || item.name);
            } else {
                console.error(`✗ Failed to insert into ${table}:`, response.status, response.statusText);
            }
        } catch (error) {
            console.error(`✗ Error inserting into ${table}:`, error.message);
        }
    }
}

// Main function
async function main() {
    console.log('Populating Supabase with sample data...\n');
    
    console.log('Inserting services...');
    await insertData('services', sampleServices);
    
    console.log('\nInserting jobs...');
    await insertData('jobs', sampleJobs);
    
    console.log('\nDone! Check your Supabase dashboard to verify the data.');
}

// Run the script
main().catch(console.error);