
import { LightningElement, wire } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import ChartJs from '@salesforce/resourceUrl/ChartJs';

import getInfluencers
    from '@salesforce/apex/InfluencerLeaderboardController.getInfluencers';

export default class InfluencerLeaderboard extends LightningElement {

    // Chart variables
    chartJsInitialized = false;
    chartJsLoading = false;
    chart;

    // Store all influencer records
    allInfluencers = [];

    // Store filtered influencer records
    influencers = [];

    // Filter values
    searchKey = '';
    selectedNiche = '';
    selectedCity = '';

    // Dropdown options
    nicheOptions = [];
    cityOptions = [];

    // Sorting
    sortDirection = 'desc';

    // Loading
    isLoading = true;

    // --------------------------------
    // LOAD CHART.JS
    // --------------------------------

    renderedCallback() {

        if (this.chartJsInitialized || this.chartJsLoading) {
            return;
        }

        this.chartJsLoading = true;

        loadScript(this, ChartJs)
            .then(() => {

                console.log('Chart.js loaded successfully');

                this.chartJsInitialized = true;
                this.chartJsLoading = false;

                this.updateChart();

            })
            .catch(error => {

                this.chartJsLoading = false;

                console.error('Chart.js loading error:', error);

            });
    }

    // --------------------------------
    // FETCH INFLUENCER RECORDS
    // --------------------------------

    @wire(getInfluencers)
    wiredInfluencers({ data, error }) {

        this.isLoading = false;

        if (data) {

            console.log('Influencer records:', data);
            console.log('Number of records:', data.length);

            this.allInfluencers = data;

            // Get unique niches
            const niches = [
                ...new Set(
                    data.map(inf => inf.Niche__c).filter(Boolean)
                )
            ];

            this.nicheOptions = niches.map(item => ({
                label: item,
                value: item
            }));

            // Get unique cities
            const cities = [
                ...new Set(
                    data.map(inf => inf.City__c).filter(Boolean)
                )
            ];

            this.cityOptions = cities.map(item => ({
                label: item,
                value: item
            }));

            // Apply filters
            this.applyFilters();

        }

        if (error) {

            console.error('Error loading influencers:', error);

            this.allInfluencers = [];
            this.influencers = [];

            this.updateChart();

        }
    }

    // --------------------------------
    // SEARCH INFLUENCER
    // --------------------------------

    handleSearch(event) {

        this.searchKey = event.target.value.toLowerCase();

        this.applyFilters();

    }

    // --------------------------------
    // FILTER BY NICHE
    // --------------------------------

    handleNicheChange(event) {

        this.selectedNiche = event.detail.value;

        this.applyFilters();

    }

    // --------------------------------
    // FILTER BY CITY
    // --------------------------------

    handleCityChange(event) {

        this.selectedCity = event.detail.value;

        this.applyFilters();

    }

    // --------------------------------
    // APPLY ALL FILTERS
    // --------------------------------

    applyFilters() {

        let filtered = [...this.allInfluencers];

        // Search filter
        if (this.searchKey) {

            filtered = filtered.filter(inf =>
                (inf.Name || '')
                    .toLowerCase()
                    .includes(this.searchKey)
            );

        }

        // Niche filter
        if (this.selectedNiche) {

            filtered = filtered.filter(inf =>
                inf.Niche__c === this.selectedNiche
            );

        }

        // City filter
        if (this.selectedCity) {

            filtered = filtered.filter(inf =>
                inf.City__c === this.selectedCity
            );

        }

        // Sort by overall score
        filtered.sort((a, b) => {

            const scoreA =
                Number(a.Overall_Score__c) || 0;

            const scoreB =
                Number(b.Overall_Score__c) || 0;

            return this.sortDirection === 'desc'
                ? scoreB - scoreA
                : scoreA - scoreB;

        });

        this.influencers = filtered;

        console.log('Filtered influencers:', this.influencers);

        // Refresh chart with filtered records
        this.updateChart();

    }

    // --------------------------------
    // CREATE OR UPDATE CHART
    // --------------------------------

    updateChart() {

        if (!this.chartJsInitialized) {
            return;
        }

        const canvas = this.template.querySelector(
            'canvas.chart-canvas'
        );

        if (!canvas) {

            console.warn('Chart canvas not found');

            return;
        }

        const ChartJS = window.Chart;

        if (!ChartJS) {

            console.error('Chart constructor not available');

            return;
        }

        // Get top 10 influencers
        const topInfluencers = this.influencers.slice(0, 10);

        // Get influencer names
        const labels = topInfluencers.map(inf =>
            inf.Name || 'Unknown'
        );

        // Get overall scores
        const scores = topInfluencers.map(inf =>
            Number(inf.Overall_Score__c) || 0
        );

        console.log('Chart labels:', labels);
        console.log('Chart scores:', scores);

        // If chart already exists, update it
        if (this.chart) {

            this.chart.data.labels = labels;

            this.chart.data.datasets[0].data = scores;

            this.chart.update();

            return;
        }

        // Create new chart
        const ctx = canvas.getContext('2d');

        this.chart = new ChartJS(ctx, {

            type: 'bar',

            data: {

                labels: labels,

                datasets: [{

                    label: 'Overall Score',

                    data: scores,

                    backgroundColor: [
                        '#3498db',
                        '#2ecc71',
                        '#f39c12',
                        '#9b59b6',
                        '#e74c3c',
                        '#1abc9c',
                        '#34495e',
                        '#e67e22',
                        '#16a085',
                        '#8e44ad'
                    ],

                    borderRadius: 6,

                    borderWidth: 1

                }]

            },

            options: {

                indexAxis: 'y',

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: true,
                        position: 'top'
                    },

                    title: {

                        display: true,

                        text: 'Top 10 Influencers Leaderboard',

                        font: {
                            size: 16
                        }

                    }

                },

                scales: {

                    x: {

                        beginAtZero: true,

                        title: {
                            display: true,
                            text: 'Overall Score'
                        }

                    },

                    y: {

                        title: {
                            display: true,
                            text: 'Influencer Name'
                        }

                    }

                }

            }

        });

        console.log('Chart created successfully');

    }

    // --------------------------------
    // RESET FILTERS
    // --------------------------------

    handleReset() {

        this.searchKey = '';

        this.selectedNiche = '';

        this.selectedCity = '';

        this.sortDirection = 'desc';

        this.applyFilters();

    }

    // --------------------------------
    // CHANGE SORTING ORDER
    // --------------------------------

    handleSort() {

        this.sortDirection =
            this.sortDirection === 'desc'
                ? 'asc'
                : 'desc';

        this.applyFilters();

    }

    // --------------------------------
    // SORT BUTTON LABEL
    // --------------------------------

    get sortLabel() {

        return this.sortDirection === 'desc'
            ? 'Highest Score First'
            : 'Lowest Score First';

    }

    // --------------------------------
    // CHECK INFLUENCER RECORDS
    // --------------------------------

    get hasInfluencers() {

        return this.influencers.length > 0;

    }

    // --------------------------------
    // DESTROY CHART WHEN COMPONENT REMOVED
    // --------------------------------

    disconnectedCallback() {

        if (this.chart) {

            this.chart.destroy();

            this.chart = undefined;

        }

    }

}
