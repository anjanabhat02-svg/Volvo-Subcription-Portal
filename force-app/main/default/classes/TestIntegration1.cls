public with sharing class TestIntegration1 {
    @AuraEnabled
        public static Map<Id,String> callExternalSystem() {
        Map<Id,String> responseObj = new Map<Id,String>();
        Http http = new Http();
        HttpRequest req = new HttpRequest();
        req.setEndpoint('https://jsonplaceholder.typicode.com');
        req.setMethod('GET');
        req.setBody('body');
        HttpResponse res = http.send(req);
        if(res.getStatus() == 'SUCCESS')
        {
            responseObj = (Map<Id,String>) Json.deserializeUntyped(res.getBody());
        }
        else {
             throw new AuraHandledException('Error');
        }
        return responseObj;

        }
}