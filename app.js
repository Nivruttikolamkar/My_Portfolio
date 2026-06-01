document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     0. DYNAMIC DINDING FROM CONFIG.JS
     ========================================== */
  if (typeof PORTFOLIO_CONFIG !== 'undefined') {
    const config = PORTFOLIO_CONFIG;
    
    // Bind Hero Title & Subtitles
    const profileNameEl = document.getElementById('profile-name');
    if (profileNameEl) profileNameEl.textContent = config.profile.name;
    
    const profileBioEl = document.getElementById('profile-bio');
    if (profileBioEl) profileBioEl.textContent = config.profile.bio;

    // Split first name for Logo text
    const names = config.profile.name.split(' ');
    if (names.length > 0) {
      const logoTextEl = document.getElementById('logo-text');
      if (logoTextEl) logoTextEl.textContent = names[0].toUpperCase();
      
      const footerLogoTextEl = document.getElementById('footer-logo-text');
      if (footerLogoTextEl) footerLogoTextEl.textContent = names[0].toUpperCase();
    }

    // Bind About Content
    const aboutHeadingEl = document.getElementById('about-heading');
    if (aboutHeadingEl) aboutHeadingEl.textContent = config.about.heading;

    const aboutTextEl = document.getElementById('about-text');
    if (aboutTextEl) aboutTextEl.textContent = config.about.text;

    // Render Categorized Skills
    const skillsContainer = document.getElementById('skills-grid-container');
    if (skillsContainer && config.skills) {
      let skillsHtml = '';
      config.skills.forEach(cat => {
        skillsHtml += `
          <div class="glass-card skills-cat-card">
            <div class="skills-cat-header">
              <div class="skills-cat-icon">${cat.icon}</div>
              <h4>${cat.category}</h4>
            </div>
            <div class="skills-tag-list">
              ${cat.items.map(item => `<span class="skills-pill">${item}</span>`).join('')}
            </div>
          </div>
        `;
      });
      skillsContainer.innerHTML = skillsHtml;
    }

    // Bind Contact Card parameters
    const profileEmailHref = document.getElementById('profile-email-href');
    if (profileEmailHref) {
      profileEmailHref.href = 'mailto:' + config.profile.email;
      profileEmailHref.textContent = config.profile.email;
    }

    const profileLocationEl = document.getElementById('profile-location');
    if (profileLocationEl) profileLocationEl.textContent = config.profile.location;

    const profileLinkedinEl = document.getElementById('profile-linkedin');
    if (profileLinkedinEl) profileLinkedinEl.href = config.profile.linkedin;

    const profileGithubEl = document.getElementById('profile-github');
    if (profileGithubEl) profileGithubEl.href = config.profile.github;
  }

  /* ==========================================
     1. DYNAMIC NAVIGATION & MOBILE MENUS
     ========================================== */
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksList = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightNavOnScroll();
  });

  // Mobile navigation drawer toggle
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinksList.classList.toggle('active');
  });

  // Close mobile drawer on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navLinksList.classList.remove('active');
    });
  });

  // Highlight navigation links on scroll coordinates
  const sections = document.querySelectorAll('section, header');
  function highlightNavOnScroll() {
    let scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${section.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ==========================================
     2. DYNAMIC TYPING EFFECT (HERO SUBTITLE)
     ========================================== */
  const typewriterText = document.getElementById('typewriter-text');
  let roles = [
    'Data Analyst ',
    'Machine Learning Modeler',
    'Business Intelligence Developer',
    'Predictive Engineer'
  ];
  
  if (typeof PORTFOLIO_CONFIG !== 'undefined' && PORTFOLIO_CONFIG.profile.subtitles) {
    roles = PORTFOLIO_CONFIG.profile.subtitles;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typewriterText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Faster backspacing
    } else {
      typewriterText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Normal typing
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full text
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }
  
  if (typewriterText) {
    type();
  }

  /* ==========================================
     3. INTERSECTION SCROLL OBSERVER (REVEAL)
     ========================================== */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(rev => {
    revealObserver.observe(rev);
  });

  /* ==========================================
     4. MACHINE LEARNING PLAYGROUND ENGINE
     ========================================= */
  // Get slider element and value placeholders
  const slideArea = document.getElementById('slide-area');
  const slideRooms = document.getElementById('slide-rooms');
  const slideLocation = document.getElementById('slide-location');
  const slideAge = document.getElementById('slide-age');

  const valArea = document.getElementById('val-area');
  const valRooms = document.getElementById('val-rooms');
  const valLocation = document.getElementById('val-location');
  const valAge = document.getElementById('val-age');

  const predictionOutput = document.getElementById('prediction-output');
  const predictionDeltaDiv = document.getElementById('prediction-delta-div');
  const gaugeFillPath = document.getElementById('gauge-fill-path');
  const gaugeNeedlePtr = document.getElementById('gauge-needle-ptr');

  // Mathematical Prediction Formula
  function runPrediction() {
    const area = parseInt(slideArea.value);
    const rooms = parseInt(slideRooms.value);
    const locationMult = parseFloat(slideLocation.value);
    const age = parseInt(slideAge.value);

    // Update labels instantly
    valArea.textContent = area.toLocaleString();
    valRooms.textContent = rooms;
    valLocation.textContent = locationMult.toFixed(1);
    valAge.textContent = age;

    // Linear formula simulating regression outputs
    // Base cost is $60,000. Each sqft adds $120. Each bedroom adds $35,000. Location scales pricing.
    let basePrice = (60000 + (area * 120) + (rooms * 35000)) * locationMult;
    
    // Newer properties are penalized less. Let's calculate year built age factor
    // Scale: 1950 adds 0% premium, 2026 adds 38% premium
    const agePremium = 1 + ((age - 1950) / 200);
    let finalPrice = basePrice * agePremium;

    // Output rendering
    predictionOutput.textContent = '$' + Math.round(finalPrice).toLocaleString();

    // Baseline average difference (baseline average set to $420,000)
    const baselineAverage = 420000;
    const priceDelta = finalPrice - baselineAverage;
    const isPositive = priceDelta >= 0;

    if (isPositive) {
      predictionDeltaDiv.className = "prediction-delta";
      predictionDeltaDiv.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>
        <span>+$${Math.abs(Math.round(priceDelta)).toLocaleString()} from average baseline</span>
      `;
    } else {
      predictionDeltaDiv.className = "prediction-delta down";
      predictionDeltaDiv.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="6 9 12 15 18 9"/></svg>
        <span>-$${Math.abs(Math.round(priceDelta)).toLocaleString()} below average baseline</span>
      `;
    }

    // Gauge calculations
    // Limits: min = $100,000, max = $1,300,000
    const minVal = 100000;
    const maxVal = 1300000;
    let fraction = (finalPrice - minVal) / (maxVal - minVal);
    fraction = Math.max(0, Math.min(1, fraction)); // clamp between 0 and 1

    // Stroke dash-offset control (283 length represents 100% fill, 0 offset represents full gauge)
    // 283 = 0% fill. 0 = 100% fill.
    const maxDash = 251.2; // Circumference of semicircle (2 * PI * r / 2) with r=80 is 251.2
    const fillOffset = maxDash - (fraction * maxDash);
    gaugeFillPath.style.strokeDasharray = `${maxDash}`;
    gaugeFillPath.style.strokeDashoffset = fillOffset;

    // Analog needle rotation (ranges from -90deg to +90deg)
    const rotationDegrees = -90 + (fraction * 180);
    gaugeNeedlePtr.style.transform = `rotate(${rotationDegrees}deg)`;
  }

  // Bind input listeners
  if (slideArea && slideRooms && slideLocation && slideAge) {
    slideArea.addEventListener('input', runPrediction);
    slideRooms.addEventListener('input', runPrediction);
    slideLocation.addEventListener('input', runPrediction);
    slideAge.addEventListener('input', runPrediction);
    
    // Initial evaluation
    runPrediction();
  }

  /* ==========================================
     5. INTERACTIVE SQL SANDBOX SIMULATOR
     ========================================== */
  const queryTabButtons = document.querySelectorAll('.query-tab-btn');
  const sqlEditorText = document.getElementById('sql-editor-text');
  const sqlExecuteBtn = document.getElementById('sql-execute-btn');
  const sqlResultsRender = document.getElementById('sql-results-render');
  const sqlQueryStats = document.getElementById('sql-query-stats');

  // Pre-compiled Database datasets
  const databaseTables = {
    customers: {
      headers: ['customer_id', 'name', 'email', 'signup_date', 'total_spent'],
      rows: [
        [1, 'Alice Vance', 'alice@vance.io', '2025-01-12', '$4,250.00'],
        [2, 'Bob Sterling', 'b.sterling@gmail.com', '2024-05-18', '$12,890.50'],
        [3, 'Catherine Wu', 'c.wu@techcorp.com', '2025-03-02', '$8,540.20'],
        [4, 'David Miller', 'dave@millers.co', '2024-11-20', '$310.40'],
        [5, 'Evelyn Carter', 'evelyn.c@gmail.com', '2024-08-05', '$9,800.75']
      ]
    },
    orders_growth: {
      headers: ['month', 'orders_count', 'revenue', 'avg_order_value'],
      rows: [
        ['2025-01', 142, '$15,430.00', '$108.66'],
        ['2025-02', 185, '$21,900.50', '$118.38'],
        ['2025-03', 210, '$28,540.20', '$135.90'],
        ['2025-04', 245, '$34,100.80', '$139.18'],
        ['2025-05', 312, '$45,890.15', '$147.08']
      ]
    },
    categories: {
      headers: ['category', 'items_sold', 'total_revenue', 'inventory_level'],
      rows: [
        ['Machine Learning Books', 1450, '$72,500.00', 45],
        ['Data Engineering Courses', 840, '$126,000.00', 12],
        ['Cloud Computing Audits', 320, '$96,000.00', 8],
        ['Analytics Consulting Hours', 190, '$47,500.00', 99]
      ]
    }
  };

  // SQL code mapping for display
  const queryCodes = {
    'query-top-users': `SELECT customer_id, name, email, signup_date, total_spent \nFROM customers \nORDER BY total_spent DESC \nLIMIT 5;`,
    'query-orders-growth': `SELECT month, orders_count, revenue, avg_order_value \nFROM monthly_sales_growth \nORDER BY month ASC;`,
    'query-categories': `SELECT category, items_sold, total_revenue, inventory_level \nFROM inventory_categories \nORDER BY total_revenue DESC;`
  };

  let activeQueryId = 'query-top-users';

  // Toggle code display on tab click
  queryTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Manage active states
      queryTabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeQueryId = btn.getAttribute('data-query-id');
      sqlEditorText.value = queryCodes[activeQueryId];
      
      // Auto clear previous output to make them click "Run"
      sqlResultsRender.innerHTML = `
        <div class="results-empty">
          <svg class="results-empty-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span>Query loaded. Click "Run SQL Query" to pull records.</span>
        </div>
      `;
      sqlQueryStats.textContent = 'Awaiting execution...';
    });
  });

  // Run/Execute button action
  sqlExecuteBtn.addEventListener('click', () => {
    // Add glowing loading state to execution button
    sqlExecuteBtn.style.opacity = '0.75';
    sqlExecuteBtn.textContent = 'Executing...';
    
    // Simulate server latency
    setTimeout(() => {
      sqlExecuteBtn.style.opacity = '1';
      sqlExecuteBtn.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        Run SQL Query
      `;

      let targetTable;
      if (activeQueryId === 'query-top-users') {
        targetTable = databaseTables.customers;
      } else if (activeQueryId === 'query-orders-growth') {
        targetTable = databaseTables.orders_growth;
      } else {
        targetTable = databaseTables.categories;
      }

      // Generate HTML Table structure
      let tableHtml = `<table class="results-table"><thead><tr>`;
      targetTable.headers.forEach(h => {
        tableHtml += `<th>${h}</th>`;
      });
      tableHtml += `</tr></thead><tbody>`;

      targetTable.rows.forEach(row => {
        tableHtml += `<tr>`;
        row.forEach(cell => {
          tableHtml += `<td>${cell}</td>`;
        });
        tableHtml += `</tr>`;
      });
      tableHtml += `</tbody></table>`;

      // Render Table
      sqlResultsRender.innerHTML = tableHtml;

      // Update timing metadata
      const latency = Math.floor(Math.random() * 6) + 2;
      sqlQueryStats.textContent = `${targetTable.rows.length} rows returned successfully in ${latency}ms`;
    }, 450);
  });

  // Initial code set
  if (sqlEditorText) {
    sqlEditorText.value = queryCodes['query-top-users'];
    sqlResultsRender.innerHTML = `
      <div class="results-empty">
        <svg class="results-empty-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span>Ready. Click "Run SQL Query" to fetch database values.</span>
      </div>
    `;
    sqlQueryStats.textContent = 'Console online';
  }

  /* ==========================================
     6. CHART.JS INTERACTIVE DASHBOARD VISUALS
     ========================================== */
  const dashMenuBtns = document.querySelectorAll('.dash-menu-btn');
  const dashTitleVal = document.getElementById('dash-title-val');
  const dashDescVal = document.getElementById('dash-desc-val');
  const dashKpi1Val = document.getElementById('dash-kpi1-val');
  const dashKpi1Lbl = document.getElementById('dash-kpi1-lbl');
  const dashKpi2Val = document.getElementById('dash-kpi2-val');
  const dashKpi2Lbl = document.getElementById('dash-kpi2-lbl');

  const regionFilter = document.getElementById('dash-region-filter');
  const timeFilter = document.getElementById('dash-time-filter');

  let activeDashTab = 'sales';
  let myChartInstance = null;

  // Datasets configured for dynamic charts
  const dashboardData = {
    sales: {
      title: 'Global Sales Forecasting',
      desc: 'Interactive visualization of aggregate regional sales projections computed via ARIMA.',
      kpis: { k1: '$1,248,500', l1: 'YTD REVENUE', k2: '+14.2%', l2: 'FORECASTED GROWTH' },
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      history: [45000, 48000, 52000, 49000, 55000, 62000, 68000, 65000, 72000, 78000, 85000, 92000],
      forecast: [null, null, null, null, null, null, null, null, null, null, 85000, 92000, 98000, 105000, 112000] // Extended for forecasting
    },
    marketing: {
      title: 'Customer Segmentation Clusters',
      desc: 'Clustered customer demographic classification analyzed using K-Means modeling.',
      kpis: { k1: '8,420', l1: 'ACTIVE CLUSTERS', k2: '74.5%', l2: 'RETENTION RATE' },
      labels: ['Champions (VIP)', 'Loyal Customers', 'Promising (New)', 'Needs Attention', 'At Risk Churn'],
      sizes: [15, 30, 20, 23, 12]
    },
    mlPerf: {
      title: 'Model Training Loss Convergence',
      desc: 'Historical cross-validation error convergence of neural network backpropagation cycles.',
      kpis: { k1: '0.041', l1: 'FINAL MSE LOSS', k2: '28 Epochs', l2: 'EARLY STOP POINT' },
      labels: ['Epoch 5', 'Epoch 10', 'Epoch 15', 'Epoch 20', 'Epoch 25', 'Epoch 30', 'Epoch 35', 'Epoch 40'],
      trainLoss: [0.65, 0.42, 0.28, 0.18, 0.11, 0.07, 0.05, 0.04],
      valLoss: [0.72, 0.49, 0.35, 0.24, 0.16, 0.12, 0.11, 0.10]
    }
  };

  // Re-creates the Chart layout based on tab and filter adjustments
  function renderChart() {
    const chartViewportEl = document.getElementById('chart-viewport');
    if (!chartViewportEl) return;
    
    const ctx = chartViewportEl.getContext('2d');
    
    // Destroy previous instance to avoid visual overlapping issues
    if (myChartInstance) {
      myChartInstance.destroy();
    }

    const region = regionFilter.value;
    const timeframe = timeFilter.value;

    // Region Scaling multiplier to simulate live queries
    let scaleMultiplier = 1.0;
    if (region === 'us') scaleMultiplier = 0.55;
    else if (region === 'eu') scaleMultiplier = 0.35;
    else if (region === 'apac') scaleMultiplier = 0.18;

    // Time window scaling
    let timeScale = 1.0;
    if (timeframe === '6m') timeScale = 0.6;
    else if (timeframe === '30d') timeScale = 0.15;

    // Global Font configuration
    Chart.defaults.color = '#9ca3af';
    Chart.defaults.font.family = "'Inter', sans-serif";

    if (activeDashTab === 'sales') {
      const dataSet = dashboardData.sales;
      dashTitleVal.textContent = dataSet.title;
      dashDescVal.textContent = dataSet.desc;

      // Adjust numbers dynamically
      const adjustedKpi = Math.round(1248500 * scaleMultiplier * timeScale);
      dashKpi1Val.textContent = '$' + adjustedKpi.toLocaleString();
      dashKpi1Lbl.textContent = dataSet.kpis.l1;
      dashKpi2Val.textContent = dataSet.kpis.k2;
      dashKpi2Lbl.textContent = dataSet.kpis.l2;

      // Adjust arrays
      let labels = [...dataSet.labels];
      let history = dataSet.history.map(v => v * scaleMultiplier);
      let forecast = dataSet.forecast.map(v => v ? v * scaleMultiplier : null);

      if (timeframe === '6m') {
        labels = labels.slice(6);
        history = history.slice(6);
        forecast = [null, null, null, null, history[history.length - 2], history[history.length - 1], 98000 * scaleMultiplier, 105000 * scaleMultiplier, 112000 * scaleMultiplier];
      } else if (timeframe === '30d') {
        labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
        history = [22000 * scaleMultiplier, 24000 * scaleMultiplier, 25000 * scaleMultiplier, 26000 * scaleMultiplier];
        forecast = [null, null, null, 26000 * scaleMultiplier, 28000 * scaleMultiplier];
      }

      myChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Historical Sales ($)',
              data: history,
              borderColor: '#00f2fe',
              backgroundColor: 'rgba(0, 242, 254, 0.05)',
              borderWidth: 3,
              fill: true,
              tension: 0.35,
              pointBackgroundColor: '#00f2fe',
              pointHoverRadius: 6
            },
            {
              label: 'ARIMA Projections ($)',
              data: forecast,
              borderColor: '#9d4edd',
              backgroundColor: 'rgba(157, 78, 221, 0.05)',
              borderWidth: 3,
              borderDash: [5, 5],
              fill: true,
              tension: 0.35,
              pointBackgroundColor: '#9d4edd',
              pointHoverRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 15 } }
          },
          scales: {
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' } },
            x: { grid: { color: 'rgba(255, 255, 255, 0.02)' } }
          }
        }
      });

    } else if (activeDashTab === 'marketing') {
      const dataSet = dashboardData.marketing;
      dashTitleVal.textContent = dataSet.title;
      dashDescVal.textContent = dataSet.desc;

      // Adjust dynamic labels
      const activeTotal = Math.round(8420 * scaleMultiplier);
      dashKpi1Val.textContent = activeTotal.toLocaleString();
      dashKpi1Lbl.textContent = dataSet.kpis.l1;
      dashKpi2Val.textContent = dataSet.kpis.k2;
      dashKpi2Lbl.textContent = dataSet.kpis.l2;

      myChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: dataSet.labels,
          datasets: [{
            data: dataSet.sizes,
            backgroundColor: [
              '#00f2fe', // Cyan
              '#4facfe', // Blue
              '#9d4edd', // Violet
              '#00f5d4', // Emerald
              '#ff477e'  // Rose
            ],
            borderWidth: 2,
            borderColor: '#0c1020',
            hoverOffset: 12
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'right', labels: { boxWidth: 12, padding: 15 } }
          },
          cutout: '65%'
        }
      });

    } else {
      // Model Loss epoch curves
      const dataSet = dashboardData.mlPerf;
      dashTitleVal.textContent = dataSet.title;
      dashDescVal.textContent = dataSet.desc;

      dashKpi1Val.textContent = dataSet.kpis.k1;
      dashKpi1Lbl.textContent = dataSet.kpis.l1;
      dashKpi2Val.textContent = dataSet.kpis.k2;
      dashKpi2Lbl.textContent = dataSet.kpis.l2;

      myChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels: dataSet.labels,
          datasets: [
            {
              label: 'Training Loss (MSE)',
              data: dataSet.trainLoss,
              borderColor: '#00f5d4',
              backgroundColor: 'transparent',
              borderWidth: 2.5,
              tension: 0.2
            },
            {
              label: 'Validation Loss (MSE)',
              data: dataSet.valLoss,
              borderColor: '#ff477e',
              backgroundColor: 'transparent',
              borderWidth: 2.5,
              tension: 0.2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 15 } }
          },
          scales: {
            y: { 
              grid: { color: 'rgba(255, 255, 255, 0.05)' },
              title: { display: true, text: 'Loss Error Value' }
            },
            x: { grid: { color: 'rgba(255, 255, 255, 0.02)' } }
          }
        }
      });
    }
  }

  // Bind dropdown filter updates
  if (regionFilter && timeFilter) {
    regionFilter.addEventListener('change', renderChart);
    timeFilter.addEventListener('change', renderChart);
  }

  // Bind menu control items
  dashMenuBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dashMenuBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeDashTab = btn.getAttribute('data-dash-tab');
      renderChart();
    });
  });

  // Init chart load
  if (document.getElementById('chart-viewport')) {
    renderChart();
  }

  /* ==========================================
     7. FEATURED PROJECTS ACCORDION SNIPPETS
     ========================================== */
  const detailsToggles = document.querySelectorAll('.project-details-toggle');

  detailsToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const projId = toggle.getAttribute('data-project-id');
      const panel = document.getElementById(`panel-${projId}`);
      const isClosed = !panel.classList.contains('active');

      // Close all drawers to make them accordion style
      document.querySelectorAll('.project-expanded-panel').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.project-details-toggle').forEach(t => {
        t.querySelector('span').textContent = 'View Snippet';
        t.querySelector('svg').style.transform = 'rotate(0deg)';
      });

      if (isClosed) {
        panel.classList.add('active');
        toggle.querySelector('span').textContent = 'Hide Snippet';
        toggle.querySelector('svg').style.transform = 'rotate(180deg)';
      }
    });
  });

  /* ==========================================
     8. Sleek Feedback Contact Console
     ========================================== */
  const contactForm = document.getElementById('contact-form');
  const frmStatusMsg = document.getElementById('frm-status-msg');
  const frmSubmitBtn = document.getElementById('frm-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameVal = document.getElementById('frm-name').value;
      const emailVal = document.getElementById('frm-email').value;
      const subjectVal = document.getElementById('frm-subject').value;
      const msgVal = document.getElementById('frm-msg').value;

      frmSubmitBtn.disabled = true;
      frmSubmitBtn.textContent = 'Sending...';
      
      const userEmail = (typeof PORTFOLIO_CONFIG !== 'undefined') ? PORTFOLIO_CONFIG.profile.email : 'alex.morgan.data@gmail.com';

      sendFormSubmitNotification(userEmail, {
        _subject: `📬 Portfolio Form: ${subjectVal}`,
        name: nameVal,
        email: emailVal,
        message: msgVal,
        _captcha: 'false',
        _next: window.location.href
      });

      frmSubmitBtn.disabled = false;
      frmSubmitBtn.textContent = 'Send Message';
      frmStatusMsg.className = 'form-status success';
      frmStatusMsg.textContent = `Success! Thank you ${nameVal}. Your message is sent and I will reach out to you soon.`;
      contactForm.reset();
    });
  }

  /* ==========================================
     9. ACCREDITED RESUME ALERTS TRACKER
     ========================================== */
  const downloadTriggers = document.querySelectorAll('.resume-download-trigger');

  function sendFormSubmitNotification(destinationEmail, values) {
    const targetName = 'formsubmit-iframe';
    let iframe = document.querySelector(`iframe[name="${targetName}"]`);

    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.name = targetName;
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
    }

    const form = document.createElement('form');
    form.style.display = 'none';
    form.method = 'POST';
    form.action = `https://formsubmit.co/${destinationEmail}`;
    form.target = targetName;

    Object.entries(values).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      }
    });

    document.body.appendChild(form);
    form.submit();
    setTimeout(() => form.remove(), 5000);
  }

  downloadTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      let emailDestination = 'alex.morgan.data@gmail.com';
      let docUrl = 'resume.pdf';

      if (typeof PORTFOLIO_CONFIG !== 'undefined') {
        emailDestination = PORTFOLIO_CONFIG.profile.email;
        docUrl = PORTFOLIO_CONFIG.profile.resumeUrl;
      }

      // Show quick confirmation to visitor
      showMicroNotification('Resume Download Initiated! Notification queued.');

      // Queue notification via hidden iframe + form (no CORS)
      try {
        sendFormSubmitNotification(emailDestination, {
          _subject: '🚨 Portfolio Action Alert: Resume Downloaded',
          name: 'Resume Download Notification',
          email: navigator.userAgent,
          message: `A visitor clicked the resume download button on ${new Date().toLocaleString()}. UserAgent: ${navigator.userAgent}`
        });
        console.log('Resume notification submitted (iframe form).');
      } catch (err) {
        console.error('Failed to queue resume notification:', err);
      }

      // Do not prevent default — allow anchor download or button behavior to proceed
    });
  });

  // Micro-overlay alert helper
  function showMicroNotification(message) {
    // Remove previous notifications if active
    const oldNotification = document.getElementById('micro-alert-overlay');
    if (oldNotification) oldNotification.remove();

    const banner = document.createElement('div');
    banner.id = 'micro-alert-overlay';
    banner.style.position = 'fixed';
    banner.style.bottom = '2rem';
    banner.style.right = '2rem';
    banner.style.zIndex = '1000';
    banner.style.padding = '1.2rem 2rem';
    banner.style.borderRadius = '12px';
    banner.style.background = 'rgba(12, 16, 32, 0.95)';
    banner.style.border = '1px solid #00f2fe';
    banner.style.boxShadow = '0 10px 30px rgba(0, 242, 254, 0.15)';
    banner.style.backdropFilter = 'blur(10px)';
    banner.style.color = '#fff';
    banner.style.fontFamily = "'Outfit', sans-serif";
    banner.style.fontSize = '0.95rem';
    banner.style.fontWeight = '600';
    banner.style.display = 'flex';
    banner.style.alignItems = 'center';
    banner.style.gap = '0.75rem';
    banner.style.animation = 'fadeIn 0.3s ease-out';

    banner.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f2fe" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span>${message}</span>
    `;

    document.body.appendChild(banner);

    // Auto-destroy after 4.5 seconds
    setTimeout(() => {
      banner.style.animation = 'fadeIn 0.3s ease-in reverse';
      setTimeout(() => banner.remove(), 300);
    }, 4500);
  }

});
