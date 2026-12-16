
public with sharing class CampaignRecommendationController {

    // Wrapper to display recommendation information
    public class RecommendationWrapper {

        @AuraEnabled
        public Id influencerId { get; set; }

        @AuraEnabled
        public String influencerName { get; set; }

        @AuraEnabled
        public String niche { get; set; }

        @AuraEnabled
        public String city { get; set; }

        @AuraEnabled
        public Decimal overallScore { get; set; }

        @AuraEnabled
        public Decimal expectedFee { get; set; }

        @AuraEnabled
        public String recommendationReason { get; set; }
    }

    // Retrieve available campaigns
    @AuraEnabled(cacheable=true)
    public static List<Brand_Campaign__c> getCampaigns() {

        return [
            SELECT Id, Name, Campaign_Niche__c,
                   Budget__c, Campaign_City__c
            FROM Brand_Campaign__c
            ORDER BY CreatedDate DESC
            LIMIT 200
        ];
    }

    // Recommend top five influencers
    @AuraEnabled(cacheable=true)
    public static List<RecommendationWrapper> getRecommendations(
        Id campaignId
    ) {

        // Validate campaign ID
        if (campaignId == null) {
            throw new AuraHandledException(
                'Please select a campaign.'
            );
        }

        // Retrieve selected campaign
        List<Brand_Campaign__c> campaigns = [
            SELECT Id, Name, Campaign_Niche__c,
                   Budget__c, Campaign_City__c
            FROM Brand_Campaign__c
            WHERE Id = :campaignId
            LIMIT 1
        ];

        if (campaigns.isEmpty()) {
            throw new AuraHandledException(
                'Selected campaign was not found.'
            );
        }

        Brand_Campaign__c campaign = campaigns[0];

        // Validate campaign requirements
        if (String.isBlank(campaign.Campaign_Niche__c)) {
            throw new AuraHandledException(
                'Please enter the campaign niche.'
            );
        }

        if (campaign.Budget__c == null ||
            campaign.Budget__c <= 0) {

            throw new AuraHandledException(
                'Please enter a valid campaign budget.'
            );
        }

        // Find eligible influencers
        List<Influencer__c> eligibleInfluencers = [
            SELECT Id, Name, Niche__c, City__c,
                   Overall_Score__c, Expected_Fee__c
            FROM Influencer__c
            WHERE Niche__c = :campaign.Campaign_Niche__c
            AND Expected_Fee__c <= :campaign.Budget__c
            ORDER BY Overall_Score__c DESC NULLS LAST,
                     Expected_Fee__c ASC
            LIMIT 5
        ];

        // Prepare recommendation results
        List<RecommendationWrapper> results =
            new List<RecommendationWrapper>();

        for (Influencer__c influencer : eligibleInfluencers) {

            RecommendationWrapper recommendation =
                new RecommendationWrapper();

            recommendation.influencerId = influencer.Id;

            recommendation.influencerName = influencer.Name;

            recommendation.niche = influencer.Niche__c;

            recommendation.city = influencer.City__c;

            recommendation.overallScore =
                influencer.Overall_Score__c;

            recommendation.expectedFee =
                influencer.Expected_Fee__c;

            // Explain why the influencer was recommended
            if (
                !String.isBlank(campaign.Campaign_City__c) &&
                influencer.City__c == campaign.Campaign_City__c
            ) {

                recommendation.recommendationReason =
                    'Niche matched, budget eligible, and city matched.';

            } else {

                recommendation.recommendationReason =
                    'Niche matched, budget eligible, and ranked by influencer score.';

            }

            results.add(recommendation);
        }

        return results;
    }
}
