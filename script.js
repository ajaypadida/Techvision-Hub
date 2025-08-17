// TechVision Hub - Advanced Dashboard JavaScript
class TechVisionHub {
    constructor() {
        this.currentTheme = 'light';
        this.charts = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeCharts();
        this.populateData();
        this.startLoadingAnimation();
        this.setupAnimations();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Sidebar toggle
        document.getElementById('sidebarToggle').addEventListener('click', () => {
            this.toggleSidebar();
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Notifications
        document.getElementById('notificationBtn').addEventListener('click', () => {
            this.showNotificationModal();
        });

        // Modal close
        document.querySelector('.modal-close').addEventListener('click', () => {
            this.hideNotificationModal();
        });

        // Chart period controls
        document.querySelectorAll('.chart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleChartPeriod(e));
        });

        // Quick actions
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuickAction(e));
        });

        // Settings
        document.getElementById('themeSelect').addEventListener('change', (e) => {
            this.changeTheme(e.target.value);
        });

        document.getElementById('accentColor').addEventListener('change', (e) => {
            this.changeAccentColor(e.target.value);
        });

        // Search functionality
        document.querySelector('.search-bar input').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
    }

    startLoadingAnimation() {
        setTimeout(() => {
            document.getElementById('loading-screen').classList.add('hidden');
            setTimeout(() => {
                document.getElementById('loading-screen').style.display = 'none';
            }, 500);
        }, 2000);
    }

    setupAnimations() {
        // Animate stats on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateStatNumbers(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.stat-number').forEach(stat => {
            observer.observe(stat);
        });
    }

    animateStatNumbers(statElement) {
        const target = parseFloat(statElement.dataset.target);
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (statElement.dataset.target.includes('.')) {
                statElement.textContent = current.toFixed(1);
            } else {
                statElement.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }

    handleNavigation(e) {
        const section = e.currentTarget.dataset.section;
        
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        e.currentTarget.classList.add('active');

        // Show section
        this.showSection(section);
        
        // Update page title and subtitle
        this.updatePageHeader(section);
    }

    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Update charts if analytics section
        if (sectionId === 'analytics') {
            this.updateAnalyticsCharts();
        }
    }

    updatePageHeader(section) {
        const titles = {
            dashboard: { title: 'Dashboard', subtitle: 'Welcome back! Here\'s what\'s happening today.' },
            analytics: { title: 'Analytics', subtitle: 'Comprehensive insights and data visualization' },
            projects: { title: 'Projects', subtitle: 'Manage and track your projects efficiently' },
            team: { title: 'Team', subtitle: 'Collaborate with your team members' },
            settings: { title: 'Settings', subtitle: 'Customize your experience' }
        };

        const header = titles[section];
        if (header) {
            document.getElementById('pageTitle').textContent = header.title;
            document.getElementById('pageSubtitle').textContent = header.subtitle;
        }
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('collapsed');
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        const icon = document.querySelector('#themeToggle i');
        icon.className = this.currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        
        // Update charts theme
        this.updateChartsTheme();
    }

    changeTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        this.updateChartsTheme();
    }

    changeAccentColor(color) {
        document.documentElement.style.setProperty('--primary-color', color);
        this.updateChartsTheme();
    }

    updateChartsTheme() {
        const isDark = this.currentTheme === 'dark';
        const textColor = isDark ? '#f9fafb' : '#1f2937';
        const gridColor = isDark ? '#374151' : '#e5e7eb';

        Object.values(this.charts).forEach(chart => {
            if (chart && chart.options) {
                chart.options.scales.x.ticks.color = textColor;
                chart.options.scales.y.ticks.color = textColor;
                chart.options.scales.x.grid.color = gridColor;
                chart.options.scales.y.grid.color = gridColor;
                chart.update();
            }
        });
    }

    initializeCharts() {
        this.initializeRevenueChart();
        this.initializePerformanceChart();
        this.initializeDemographicsChart();
    }

    initializeRevenueChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) return;

        this.charts.revenue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Revenue',
                    data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#6366f1',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#6b7280' }
                    },
                    y: {
                        grid: { color: '#e5e7eb' },
                        ticks: { color: '#6b7280' }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    initializePerformanceChart() {
        const ctx = document.getElementById('performanceChart');
        if (!ctx) return;

        this.charts.performance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Performance',
                    data: [85, 92, 78, 95, 88, 96],
                    backgroundColor: 'rgba(99, 102, 241, 0.8)',
                    borderColor: '#6366f1',
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#6b7280' }
                    },
                    y: {
                        grid: { color: '#e5e7eb' },
                        ticks: { color: '#6b7280' }
                    }
                }
            }
        });
    }

    initializeDemographicsChart() {
        const ctx = document.getElementById('demographicsChart');
        if (!ctx) return;

        this.charts.demographics = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['18-24', '25-34', '35-44', '45-54', '55+'],
                datasets: [{
                    data: [25, 35, 20, 15, 5],
                    backgroundColor: [
                        '#6366f1',
                        '#8b5cf6',
                        '#06b6d4',
                        '#10b981',
                        '#f59e0b'
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#6b7280' }
                    }
                }
            }
        });
    }

    updateAnalyticsCharts() {
        // Refresh charts when analytics section is shown
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.update();
        });
    }

    handleChartPeriod(e) {
        const period = e.target.dataset.period;
        
        // Update active button
        document.querySelectorAll('.chart-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');

        // Update chart data based on period
        this.updateRevenueChartData(period);
    }

    updateRevenueChartData(period) {
        const data = {
            '7d': [12000, 19000, 15000, 25000, 22000, 30000, 28000],
            '30d': [12000, 19000, 15000, 25000, 22000, 30000, 28000, 32000, 28000, 35000, 30000, 38000, 32000, 40000, 35000, 42000, 38000, 45000, 40000, 48000, 42000, 50000, 45000, 52000, 48000, 55000, 50000, 58000, 52000, 60000],
            '90d': [12000, 19000, 15000, 25000, 22000, 30000, 28000, 32000, 28000, 35000, 30000, 38000, 32000, 40000, 35000, 42000, 38000, 45000, 40000, 48000, 42000, 50000, 45000, 52000, 48000, 55000, 50000, 58000, 52000, 60000, 58000, 65000, 60000, 68000, 62000, 70000, 65000, 72000, 68000, 75000, 70000, 78000, 72000, 80000, 75000, 82000, 78000, 85000, 80000, 88000, 82000, 90000, 85000, 92000, 88000, 95000, 90000, 98000, 92000, 100000, 95000, 102000, 98000, 105000, 100000, 108000, 102000, 110000, 105000, 112000, 108000, 115000, 110000, 118000, 112000, 120000, 115000, 122000, 118000, 125000, 120000, 128000, 122000, 130000, 125000, 132000, 128000, 135000, 130000, 138000, 132000, 140000, 135000, 142000, 138000, 145000, 140000, 148000, 142000, 150000, 145000, 152000, 148000, 155000, 150000, 158000, 152000, 160000, 155000, 162000, 158000, 165000, 160000, 168000, 162000, 170000, 165000, 172000, 168000, 175000, 170000, 178000, 172000, 180000, 175000, 182000, 178000, 185000, 180000, 188000, 182000, 190000, 185000, 192000, 188000, 195000, 190000, 198000, 192000, 200000]
        };

        const labels = {
            '7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            '30d': Array.from({length: 30}, (_, i) => `Day ${i + 1}`),
            '90d': Array.from({length: 90}, (_, i) => `Day ${i + 1}`)
        };

        if (this.charts.revenue) {
            this.charts.revenue.data.labels = labels[period];
            this.charts.revenue.data.datasets[0].data = data[period];
            this.charts.revenue.update();
        }
    }

    handleQuickAction(e) {
        const action = e.currentTarget.dataset.action;
        
        switch(action) {
            case 'new-project':
                this.showToast('Creating new project...', 'info');
                break;
            case 'generate-report':
                this.showToast('Generating report...', 'info');
                setTimeout(() => this.showToast('Report generated successfully!', 'success'), 2000);
                break;
            case 'schedule-meeting':
                this.showToast('Opening calendar...', 'info');
                break;
            case 'export-data':
                this.showToast('Exporting data...', 'info');
                setTimeout(() => this.showToast('Data exported successfully!', 'success'), 2000);
                break;
        }
    }

    showNotificationModal() {
        const modal = document.getElementById('notificationModal');
        modal.classList.add('show');
    }

    hideNotificationModal() {
        const modal = document.getElementById('notificationModal');
        modal.classList.remove('show');
    }

    handleSearch(query) {
        if (query.length < 2) return;
        
        // Simulate search functionality
        this.showToast(`Searching for: ${query}`, 'info');
    }

    showToast(message, type = 'info') {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fas fa-${this.getToastIcon(type)}"></i>
            <span>${message}</span>
        `;

        // Add styles
        Object.assign(toast.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: this.getToastColor(type),
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: '10000',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease-out'
        });

        document.body.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    getToastIcon(type) {
        const icons = {
            info: 'info-circle',
            success: 'check-circle',
            warning: 'exclamation-triangle',
            error: 'times-circle'
        };
        return icons[type] || 'info-circle';
    }

    getToastColor(type) {
        const colors = {
            info: '#6366f1',
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444'
        };
        return colors[type] || '#6366f1';
    }

    populateData() {
        this.populateActivityList();
        this.populateTeamGrid();
        this.populateProjectsGrid();
        this.populateTeamList();
    }

    populateActivityList() {
        const activities = [
            { icon: 'user-plus', title: 'New team member joined', desc: 'Sarah Johnson joined the development team', time: '2 minutes ago' },
            { icon: 'check-circle', title: 'Project completed', desc: 'E-commerce platform successfully launched', time: '1 hour ago' },
            { icon: 'chart-line', title: 'Revenue milestone', desc: 'Monthly revenue exceeded $100k target', time: '3 hours ago' },
            { icon: 'exclamation-triangle', title: 'System alert', desc: 'Server performance optimization required', time: '5 hours ago' }
        ];

        const container = document.getElementById('activityList');
        if (!container) return;

        container.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.desc}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');
    }

    populateTeamGrid() {
        const team = [
            { name: 'John D.', role: 'Lead Dev', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
            { name: 'Sarah J.', role: 'UX Designer', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
            { name: 'Mike R.', role: 'Backend Dev', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
            { name: 'Emma L.', role: 'Frontend Dev', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' }
        ];

        const container = document.getElementById('teamGrid');
        if (!container) return;

        container.innerHTML = team.map(member => `
            <div class="team-member">
                <div class="team-avatar">
                    <img src="${member.avatar}" alt="${member.name}">
                </div>
                <div class="team-name">${member.name}</div>
                <div class="team-role">${member.role}</div>
            </div>
        `).join('');
    }

    populateProjectsGrid() {
        const projects = [
            { title: 'E-commerce Platform', status: 'completed', desc: 'Modern online shopping platform with advanced features', progress: 100, deadline: 'Dec 15, 2024' },
            { title: 'Mobile App Redesign', status: 'active', desc: 'Complete redesign of the mobile application', progress: 75, deadline: 'Jan 30, 2025' },
            { title: 'AI Chatbot Integration', status: 'pending', desc: 'Integration of AI-powered chatbot for customer support', progress: 25, deadline: 'Feb 15, 2025' }
        ];

        const container = document.getElementById('projectsGrid');
        if (!container) return;

        container.innerHTML = projects.map(project => `
            <div class="project-card">
                <div class="project-header">
                    <div class="project-title">${project.title}</div>
                    <div class="project-status ${project.status}">${project.status}</div>
                </div>
                <div class="project-description">${project.desc}</div>
                <div class="project-progress">
                    <div class="progress-bar" style="width: ${project.progress}%"></div>
                </div>
                <div class="project-meta">
                    <span>Progress: ${project.progress}%</span>
                    <span>Deadline: ${project.deadline}</span>
                </div>
            </div>
        `).join('');
    }

    populateTeamList() {
        const team = [
            { name: 'John Developer', role: 'Full Stack Engineer', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
            { name: 'Sarah Johnson', role: 'UX Designer', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
            { name: 'Mike Rodriguez', role: 'Backend Developer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
            { name: 'Emma Lee', role: 'Frontend Developer', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' }
        ];

        const container = document.getElementById('teamList');
        if (!container) return;

        container.innerHTML = team.map(member => `
            <div class="team-member-card">
                <div class="team-member-avatar">
                    <img src="${member.avatar}" alt="${member.name}">
                </div>
                <div class="team-member-info">
                    <h4>${member.name}</h4>
                    <p>${member.role}</p>
                </div>
            </div>
        `).join('');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TechVisionHub();
});

// Add some additional interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add hover effects to cards
    document.querySelectorAll('.stat-card, .project-card, .analytics-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add click ripple effect to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        button {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
}); 