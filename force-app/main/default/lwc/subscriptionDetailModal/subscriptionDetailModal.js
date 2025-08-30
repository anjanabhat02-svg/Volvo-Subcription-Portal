import { api, LightningElement, track } from 'lwc';
import { LightningModal } from 'lightning/modal';

export default class SubscriptionDetailModal extends LightningElement {
    
    @track  details = {};
    @api content;
    constructor() {
        super();
         this.details.name = 'Test1';
    }
    handleClose(event)
    {
        const onclosemodal = new CustomEvent('closemodal');
        this.dispatchEvent(onclosemodal);
    }
    handleOkay()
    {
        this.close('ok');
    }
}