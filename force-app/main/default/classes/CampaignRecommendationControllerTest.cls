
@IsTest
private class CampaignRecommendationControllerTest {

    @TestSetup
    static void createTestData() {

        // Create brand campaign
        Brand_Campaign__c campaign =
            new Brand_Campaign__c(
                Name = 'Summer Fashion Campaign',
                Campaign_Niche__c = 'Fashion',
                Budget__c = 10000,
                Campaign_City__c = 'Bangalore'
            );

        insert campaign;

        // Create six matching influencers
        List<Influencer__c> influencers =
            new List<Influencer__c>();

        for (Integer i = 1; i <= 6; i++) {

            influencers.add(
                new Influencer__c(
                    Name = 'Fashion Influencer ' + i,
                    Niche__c = 'Fashion',
                    City__c = 'Bangalore',
                    Overall_Score__c = 50 + (i * 5),
                    Expected_Fee__c = 5000
                )
            );
        }

        // Influencer with a different niche
        influencers.add(
            new Influencer__c(
                Name = 'Technology Influencer',
                Niche__c = 'Technology',
                City__c = 'Bangalore',
                Overall_Score__c = 99,
                Expected_Fee__c = 5000
            )
        );

        // Influencer exceeding the campaign budget
        influencers.add(
            new Influencer__c(
                Name = 'Expensive Fashion Influencer',
                Niche__c = 'Fashion',
                City__c = 'Bangalore',
                Overall_Score__c = 100,
                Expected_Fee__c = 20000
            )
        );

        insert influencers;
    }

    // Test campaign retrieval
    @IsTest
    static void testGetCampaigns() {

        Test.startTest();

        List<Brand_Campaign__c> campaigns =
            CampaignRecommendationController.getCampaigns();

        Test.stopTest();

        Assert.areEqual(
            1,
            campaigns.size(),
            'One campaign should be returned.'
        );
    }

    // Test top five recommendations
    @IsTest
    static void testGetRecommendations() {

        Brand_Campaign__c campaign = [
            SELECT Id
            FROM Brand_Campaign__c
            LIMIT 1
        ];

        Test.startTest();

        List<CampaignRecommendationController.RecommendationWrapper>
            results =
            CampaignRecommendationController.getRecommendations(
                campaign.Id
            );

        Test.stopTest();

        Assert.areEqual(
            5,
            results.size(),
            'Exactly five eligible influencers should be returned.'
        );

        Assert.areEqual(
            'Fashion Influencer 6',
            results[0].influencerName,
            'Highest scoring eligible influencer should rank first.'
        );

        Assert.areEqual(
            'Fashion',
            results[0].niche,
            'Recommended influencer should match campaign niche.'
        );

        Assert.isTrue(
            results[0].expectedFee <= 10000,
            'Recommended influencer must fit the budget.'
        );
    }

    // Test missing campaign ID
    @IsTest
    static void testNullCampaignId() {

        Boolean exceptionThrown = false;

        Test.startTest();

        try {

            CampaignRecommendationController.getRecommendations(null);

        } catch (AuraHandledException error) {

            exceptionThrown = true;

        }

        Test.stopTest();

        Assert.isTrue(
            exceptionThrown,
            'An exception should occur when campaign ID is missing.'
        );
    }
}
