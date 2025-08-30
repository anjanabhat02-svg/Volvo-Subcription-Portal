import { LightningElement, track, wire } from 'lwc';
import getSubscriptionDetails from '@salesforce/apex/MysubscriptionDetails.getSubscriptionDetails';
export default class MySubscriptions extends LightningElement {
    @track subscriptions = [];
    @track error;
    @track dataRes = [];
    @track columns = [
    { label: 'Subscription Name', fieldName: 'Name' },
    { label: 'Status', fieldName: 'Status__c' },
    { label: 'Subscription Name', fieldName: 'id', type:'button', 
        typeAttributes:{ label:{fieldName:'Name'},
        tooltip:'Details'

    } },
];
showModal = false;

    
  /*  @wire(getSubscriptionDetails,{searchKey:null})
    handleData({ error, data }) {
        if (data) {
            this.subscriptions = data;
            this.dataRes = data;
            console.log('test data@@@',this.subscriptions);
            console.log('test data1',data);
        } else if (error) {
            this.error = error;
        }
    }*/
   connectedCallback()
   {
        getSubscriptionDetails({searchKey:null}).then(response =>{
                    this.subscriptions = response;
            this.dataRes = response;
            console.log('test data@@',this.subscriptions);

                }).catch(error => {
                    this.error = error;
                });
   }
    searchSubscription(event)
    {
        console.log('event',event.target.value);
        const searchKey = event.target.value;
        console.log(searchKey);
                getSubscriptionDetails({searchKey:searchKey}).then(response =>{
                    this.subscriptions = response;
            this.dataRes = response;
            console.log('test data',this.subscriptions);

                }).catch(error => {
                    this.error = error;
                });
                 
    }
    showModalSection(event)
    {
        this.showModal = true
    }
    closeModal()
    {
        this.showModal = false;
    }
            
    
}