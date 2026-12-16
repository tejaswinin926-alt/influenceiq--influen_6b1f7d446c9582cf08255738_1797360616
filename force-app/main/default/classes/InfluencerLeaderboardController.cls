public with sharing class InfluencerLeaderboardController {

    @AuraEnabled(cacheable=true)
    public static List<Influencer__c> getInfluencers() {

        return [
            SELECT Id, Name, Niche__c,
                   City__c, Overall_Score__c
            FROM Influencer__c
            ORDER BY Overall_Score__c DESC
            LIMIT 200
        ];
    }
}