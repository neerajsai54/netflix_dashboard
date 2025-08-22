// Netflix Dashboard JavaScript

// Global variables
let charts = {};
let originalData = {};
let filteredData = {};

// Netflix data
const netflixData = {
  "shows": [
    {"show_name": "Wednesday", "views_millions": 252.1, "genre": "Comedy Horror", "seasons": 1, "release_year": 2022, "rating": 8.1, "hours_watched_millions": 1718.8, "completion_rate": 0.73},
    {"show_name": "Stranger Things", "views_millions": 140.7, "genre": "Sci-Fi Horror", "seasons": 4, "release_year": 2016, "rating": 8.7, "hours_watched_millions": 1838.0, "completion_rate": 0.85},
    {"show_name": "Adolescence", "views_millions": 142.6, "genre": "Drama", "seasons": 1, "release_year": 2025, "rating": 7.9, "hours_watched_millions": 1031.1, "completion_rate": 0.68},
    {"show_name": "Squid Game", "views_millions": 192.6, "genre": "Thriller", "seasons": 2, "release_year": 2021, "rating": 8.0, "hours_watched_millions": 2280.5, "completion_rate": 0.78},
    {"show_name": "Bridgerton", "views_millions": 113.3, "genre": "Romance", "seasons": 3, "release_year": 2020, "rating": 7.3, "hours_watched_millions": 929.3, "completion_rate": 0.71},
    {"show_name": "Money Heist", "views_millions": 106.0, "genre": "Heist Thriller", "seasons": 5, "release_year": 2017, "rating": 8.2, "hours_watched_millions": 846.5, "completion_rate": 0.82},
    {"show_name": "The Queen's Gambit", "views_millions": 112.8, "genre": "Drama", "seasons": 1, "release_year": 2020, "rating": 8.5, "hours_watched_millions": 746.4, "completion_rate": 0.89},
    {"show_name": "Dahmer", "views_millions": 115.6, "genre": "True Crime", "seasons": 1, "release_year": 2022, "rating": 8.2, "hours_watched_millions": 803.2, "completion_rate": 0.76},
    {"show_name": "The Night Agent", "views_millions": 98.2, "genre": "Action Thriller", "seasons": 1, "release_year": 2023, "rating": 7.5, "hours_watched_millions": 629.8, "completion_rate": 0.69},
    {"show_name": "Lupin", "views_millions": 84.9, "genre": "Crime Mystery", "seasons": 3, "release_year": 2021, "rating": 7.5, "hours_watched_millions": 567.2, "completion_rate": 0.72}
  ],
  "regions": [
    {"region": "North America", "subscribers_millions": 75.2, "revenue_millions": 8750, "top_genre": "Sci-Fi Horror", "growth_rate": 0.15},
    {"region": "Europe", "subscribers_millions": 73.8, "revenue_millions": 7380, "top_genre": "Crime Mystery", "growth_rate": 0.12},
    {"region": "Asia Pacific", "subscribers_millions": 89.1, "revenue_millions": 6230, "top_genre": "Thriller", "growth_rate": 0.28},
    {"region": "Latin America", "subscribers_millions": 39.6, "revenue_millions": 2970, "top_genre": "Drama", "growth_rate": 0.22},
    {"region": "EMEA", "subscribers_millions": 31.4, "revenue_millions": 2199, "top_genre": "Romance", "growth_rate": 0.18}
  ],
  "genres": [
    {"genre": "Sci-Fi Horror", "total_views_millions": 189.5, "avg_rating": 8.4, "content_count": 45, "avg_completion_rate": 0.82},
    {"genre": "Comedy Horror", "total_views_millions": 252.1, "avg_rating": 8.1, "content_count": 23, "avg_completion_rate": 0.73},
    {"genre": "Drama", "total_views_millions": 256.2, "avg_rating": 7.8, "content_count": 167, "avg_completion_rate": 0.71},
    {"genre": "Thriller", "total_views_millions": 298.6, "avg_rating": 7.9, "content_count": 89, "avg_completion_rate": 0.75},
    {"genre": "Romance", "total_views_millions": 173.3, "avg_rating": 7.1, "content_count": 34, "avg_completion_rate": 0.69},
    {"genre": "Crime Mystery", "total_views_millions": 190.9, "avg_rating": 7.8, "content_count": 56, "avg_completion_rate": 0.77},
    {"genre": "True Crime", "total_views_millions": 115.6, "avg_rating": 8.3, "content_count": 28, "avg_completion_rate": 0.81},
    {"genre": "Action Thriller", "total_views_millions": 142.7, "avg_rating": 7.4, "content_count": 67, "avg_completion_rate": 0.68}
  ],
  "monthly_trends": [
    {"month": "2024-09", "month_name": "September 2024", "subscribers_millions": 269.6, "revenue_millions": 29656.0, "new_content_count": 15, "churn_rate": 0.045, "avg_watch_time_hours": 3.8},
    {"month": "2024-10", "month_name": "October 2024", "subscribers_millions": 272.8, "revenue_millions": 30008.0, "new_content_count": 18, "churn_rate": 0.041, "avg_watch_time_hours": 3.6},
    {"month": "2024-11", "month_name": "November 2024", "subscribers_millions": 276.0, "revenue_millions": 30360.0, "new_content_count": 12, "churn_rate": 0.038, "avg_watch_time_hours": 4.1},
    {"month": "2024-12", "month_name": "December 2024", "subscribers_millions": 279.2, "revenue_millions": 30712.0, "new_content_count": 22, "churn_rate": 0.035, "avg_watch_time_hours": 4.2},
    {"month": "2025-01", "month_name": "January 2025", "subscribers_millions": 282.4, "revenue_millions": 31064.0, "new_content_count": 14, "churn_rate": 0.042, "avg_watch_time_hours": 3.9},
    {"month": "2025-02", "month_name": "February 2025", "subscribers_millions": 285.6, "revenue_millions": 31416.0, "new_content_count": 19, "churn_rate": 0.039, "avg_watch_time_hours": 3.7},
    {"month": "2025-03", "month_name": "March 2025", "subscribers_millions": 288.8, "revenue_millions": 31768.0, "new_content_count": 16, "churn_rate": 0.044, "avg_watch_time_hours": 3.8},
    {"month": "2025-04", "month_name": "April 2025", "subscribers_millions": 292.0, "revenue_millions": 32120.0, "new_content_count": 21, "churn_rate": 0.037, "avg_watch_time_hours": 4.0},
    {"month": "2025-05", "month_name": "May 2025", "subscribers_millions": 295.2, "revenue_millions": 32472.0, "new_content_count": 17, "churn_rate": 0.040, "avg_watch_time_hours": 3.5},
    {"month": "2025-06", "month_name": "June 2025", "subscribers_millions": 298.4, "revenue_millions": 32824.0, "new_content_count": 13, "churn_rate": 0.043, "avg_watch_time_hours": 3.9},
    {"month": "2025-07", "month_name": "July 2025", "subscribers_millions": 301.6, "revenue_millions": 33176.0, "new_content_count": 20, "churn_rate": 0.036, "avg_watch_time_hours": 4.1},
    {"month": "2025-08", "month_name": "August 2025", "subscribers_millions": 309.1, "revenue_millions": 34001.0, "new_content_count": 25, "churn_rate": 0.038, "avg_watch_time_hours": 3.4}
  ],
  "kpis": {
    "total_subscribers": 309.1,
    "monthly_revenue": 34001.0,
    "content_library_size": 15000,
    "avg_user_rating": 7.8,
    "monthly_active_users": 278.5,
    "avg_session_duration": 3.4,
    "customer_acquisition_cost": 32.5,
    "customer_lifetime_value": 291.2,
    "churn_rate": 0.038,
    "content_budget_millions": 17000
  }
};

// Chart colors matching Netflix theme
const chartColors = ['#E50914', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    // Set current date and last updated
    const now = new Date();
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    document.getElementById('lastUpdated').textContent = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    // Store original data
    originalData = JSON.parse(JSON.stringify(netflixData));
    filteredData = JSON.parse(JSON.stringify(netflixData));
    
    // Initialize all charts
    initializeCharts();
    
    // Set up event listeners for filters
    setupFilterEventListeners();
}

function setupFilterEventListeners() {
    const filters = ['dateRange', 'regionFilter', 'genreFilter', 'contentType'];
    filters.forEach(filterId => {
        const element = document.getElementById(filterId);
        if (element) {
            element.addEventListener('change', applyFilters);
        }
    });
}

function initializeCharts() {
    createTopShowsChart();
    createRegionalChart();
    createSubscriberGrowthChart();
    createGenreChart();
    createMonthlyTrendsChart();
}

function createTopShowsChart() {
    const ctx = document.getElementById('topShowsChart').getContext('2d');
    
    const topShows = filteredData.shows
        .sort((a, b) => b.views_millions - a.views_millions)
        .slice(0, 10);
    
    charts.topShows = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: topShows.map(show => show.show_name),
            datasets: [{
                label: 'Views (Millions)',
                data: topShows.map(show => show.views_millions),
                backgroundColor: chartColors[0],
                borderColor: chartColors[0],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#E50914',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: '#333'
                    },
                    ticks: {
                        color: '#ccc'
                    }
                },
                y: {
                    grid: {
                        color: '#333'
                    },
                    ticks: {
                        color: '#ccc'
                    }
                }
            }
        }
    });
}

function createRegionalChart() {
    const ctx = document.getElementById('regionalChart').getContext('2d');
    
    charts.regional = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: filteredData.regions.map(region => region.region),
            datasets: [{
                data: filteredData.regions.map(region => region.subscribers_millions),
                backgroundColor: chartColors.slice(0, filteredData.regions.length),
                borderColor: '#000',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#ccc',
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#E50914',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed}M (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createSubscriberGrowthChart() {
    const ctx = document.getElementById('subscriberGrowthChart').getContext('2d');
    
    charts.subscriberGrowth = new Chart(ctx, {
        type: 'line',
        data: {
            labels: filteredData.monthly_trends.map(trend => trend.month_name.split(' ')[0]),
            datasets: [{
                label: 'Subscribers (Millions)',
                data: filteredData.monthly_trends.map(trend => trend.subscribers_millions),
                borderColor: chartColors[0],
                backgroundColor: `${chartColors[0]}20`,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: chartColors[0],
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#ccc'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#E50914',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    grid: {
                        color: '#333'
                    },
                    ticks: {
                        color: '#ccc'
                    }
                },
                y: {
                    beginAtZero: false,
                    grid: {
                        color: '#333'
                    },
                    ticks: {
                        color: '#ccc'
                    }
                }
            }
        }
    });
}

function createGenreChart() {
    const ctx = document.getElementById('genreChart').getContext('2d');
    
    const sortedGenres = filteredData.genres
        .sort((a, b) => b.total_views_millions - a.total_views_millions);
    
    charts.genre = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedGenres.map(genre => genre.genre),
            datasets: [{
                label: 'Total Views (Millions)',
                data: sortedGenres.map(genre => genre.total_views_millions),
                backgroundColor: chartColors.slice(0, sortedGenres.length),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#E50914',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    grid: {
                        color: '#333'
                    },
                    ticks: {
                        color: '#ccc',
                        maxRotation: 45
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#333'
                    },
                    ticks: {
                        color: '#ccc'
                    }
                }
            }
        }
    });
}

function createMonthlyTrendsChart() {
    const ctx = document.getElementById('monthlyTrendsChart').getContext('2d');
    
    charts.monthlyTrends = new Chart(ctx, {
        type: 'line',
        data: {
            labels: filteredData.monthly_trends.map(trend => trend.month_name.split(' ')[0]),
            datasets: [{
                label: 'Subscribers (Millions)',
                data: filteredData.monthly_trends.map(trend => trend.subscribers_millions),
                borderColor: chartColors[0],
                backgroundColor: `${chartColors[0]}20`,
                borderWidth: 2,
                fill: false,
                yAxisID: 'y'
            }, {
                label: 'Revenue (Millions)',
                data: filteredData.monthly_trends.map(trend => trend.revenue_millions),
                borderColor: chartColors[1],
                backgroundColor: `${chartColors[1]}20`,
                borderWidth: 2,
                fill: false,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#ccc'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#E50914',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    grid: {
                        color: '#333'
                    },
                    ticks: {
                        color: '#ccc'
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: {
                        color: '#333'
                    },
                    ticks: {
                        color: '#ccc'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false,
                    },
                    ticks: {
                        color: '#ccc'
                    }
                }
            }
        }
    });
}

// Tab switching functionality
function switchTab(tabName) {
    // Update active tab
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Here you could show/hide different chart sections based on tab
    // For now, all charts are visible in overview
}

// Filter functionality
function applyFilters() {
    const dateRange = document.getElementById('dateRange').value;
    const regionFilter = document.getElementById('regionFilter').value;
    const genreFilter = document.getElementById('genreFilter').value;
    const contentType = document.getElementById('contentType').value;
    
    // Reset filtered data
    filteredData = JSON.parse(JSON.stringify(originalData));
    
    // Apply region filter
    if (regionFilter !== 'all') {
        filteredData.regions = filteredData.regions.filter(region => region.region === regionFilter);
    }
    
    // Apply genre filter
    if (genreFilter !== 'all') {
        filteredData.shows = filteredData.shows.filter(show => show.genre === genreFilter);
        filteredData.genres = filteredData.genres.filter(genre => genre.genre === genreFilter);
    }
    
    // Apply date range filter (simplified - in real app would filter by actual dates)
    if (dateRange !== 'all') {
        const monthsToShow = dateRange === '3months' ? 3 : dateRange === '6months' ? 6 : 12;
        filteredData.monthly_trends = filteredData.monthly_trends.slice(-monthsToShow);
    }
    
    // Update all charts with filtered data
    updateAllCharts();
}

function resetFilters() {
    // Reset all filter controls
    document.getElementById('dateRange').value = 'all';
    document.getElementById('regionFilter').value = 'all';
    document.getElementById('genreFilter').value = 'all';
    document.getElementById('contentType').value = 'all';
    
    // Reset filtered data
    filteredData = JSON.parse(JSON.stringify(originalData));
    
    // Update all charts
    updateAllCharts();
}

function updateAllCharts() {
    // Destroy existing charts
    Object.values(charts).forEach(chart => {
        if (chart) chart.destroy();
    });
    
    // Recreate all charts with filtered data
    initializeCharts();
}

// Export functionality
function exportToPDF() {
    alert('PDF export functionality would be implemented here. In a real application, this would generate a PDF report of the current dashboard state.');
}

function exportToExcel() {
    alert('Excel export functionality would be implemented here. In a real application, this would export the filtered data to an Excel file.');
}

// Utility functions
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function formatCurrency(num) {
    return '$' + formatNumber(num);
}