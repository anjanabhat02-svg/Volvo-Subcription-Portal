import { LightningElement, track } from 'lwc';
//import basePath from '@salesforce/community/basePath';
import callExternalSystem from '@salesforce/apex/TestIntegration1.callExternalSystem';
export default class MyIntegration extends LightningElement {
    @track data = [];
    @track res = [];
    columns = [
    {label: 'Name',fieldName: 'animals',type: 'text',sortable: true}
    ];
    baseUrl = window.location.origin;
       
    fetchFromOut(event) {
        console.log('called');
        callExternalSystem().then(response =>{
            console.log('res received');

            this.data = (response);
                console.log('Posts:', this.data);
                // for(var i=0;i<this.res.length;i++)
                // {
                //     this.data[i] = {};
                //     this.data[i].Name = this.res[i].title;
                // }
        }).catch(error =>{
            console.log(error);
        })
        
    }
    
}

