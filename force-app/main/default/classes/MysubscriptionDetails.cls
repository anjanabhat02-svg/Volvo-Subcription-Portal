public with sharing class MysubscriptionDetails {
    @AuraEnabled (cacheable=true)
    public static list <Subscription__c> getSubscriptionDetails(string searchKey)
    {
        list <Subscription__c> sub = new List<Subscription__c>();
       try { 
          // system.debug('searchKey'+searchKey);
          if(searchKey !=null && searchKey!='')
          {
            string searchKeyStr = searchKey+'%';
           	sub=[select Name,Status__c,Id from Subscription__c where Name like :searchKeyStr];
          }
           else
               sub=[select Name,Status__c,id from Subscription__c];
           
           /* system.debug('called'+sub.size());
            for(Subscription__c subs: sub)
            {
                system.debug('Subscription name:'+subs.Name);
            }*/
       }
        catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
        return sub;
    }
}