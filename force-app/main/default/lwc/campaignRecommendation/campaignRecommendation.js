
import { LightningElement, wire } from 'lwc';

import getCampaigns
    from '@salesforce/apex/CampaignRecommendationController.getCampaigns';

import getRecommendations
    from '@salesforce/apex/CampaignRecommendationController.getRecommendations';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';

// Datatable columns
const COLUMNS = [
    {
        label: 'Influencer Name',
        fieldName: 'influencerName',
        type: 'text'
    },
    {
        label: 'Niche',
        fieldName: 'niche',
        type: 'text'
    },
    {
        label: 'City',
        fieldName: 'city',
        type: 'text'
    },
    {
        label: 'Overall Score',
        fieldName: 'overallScore',
        type: 'number'
    },
    {
        label: 'Expected Fee',
        fieldName: 'expectedFee',
        type: 'currency'
    },
    {
        label: 'Recommendation Reason',
        fieldName: 'recommendationReason',
        type: 'text',
        wrapText: true
    }
];

export default class CampaignRecommendation extends LightningElement {

    // Datatable configuration
    columns = COLUMNS;

    // Campaign dropdown options
    campaignOptions = [];

    // Selected campaign
    selectedCampaignId = '';

    // Recommendation records
    recommendations = [];

    // Loading indicator
    isLoading = false;

    // No results indicator
    showNoResults = false;

    // Check whether recommendations are available
    get hasRecommendations() {
        return this.recommendations &&
            this.recommendations.length > 0;
    }

    // Retrieve campaign records
    @wire(getCampaigns)
    wiredCampaigns({ data, error }) {

        if (data) {

            this.campaignOptions = data.map(campaign => ({
                label: campaign.Name,
                value: campaign.Id
            }));

        } else if (error) {

            this.showToast(
                'Error',
                'Unable to load campaigns.',
                'error'
            );

            console.error('Campaign loading error:', error);
        }
    }

    // Select campaign
    handleCampaignChange(event) {

        this.selectedCampaignId = event.detail.value;

        this.recommendations = [];

        this.showNoResults = false;
    }

    // Generate recommendations
    async handleRecommend() {

        if (!this.selectedCampaignId) {

            this.showToast(
                'Warning',
                'Please select a brand campaign first.',
                'warning'
            );

            return;
        }

        this.isLoading = true;

        this.showNoResults = false;

        this.recommendations = [];

        try {

            const result = await getRecommendations({
                campaignId: this.selectedCampaignId
            });

            console.log(
                'Recommendation response:',
                JSON.stringify(result)
            );

            this.recommendations = result || [];

            this.showNoResults =
                this.recommendations.length === 0;

            this.showToast(
                'Success',
                this.recommendations.length +
                ' influencer recommendations generated.',
                'success'
            );

        } catch (error) {

            this.showToast(
                'Error',
                this.getErrorMessage(error),
                'error'
            );

            console.error(
                'Recommendation error:',
                error
            );

        } finally {

            this.isLoading = false;

        }
    }

    // Display notifications
    showToast(title, message, variant) {

        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant
            })
        );
    }

    // Extract Salesforce error message
    getErrorMessage(error) {

        return error?.body?.message ||
            error?.message ||
            'An unexpected error occurred.';
    }
}
