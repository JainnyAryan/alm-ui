define(
 
  [
     'knockout',
    'ojs/ojinputtext',
    'ojs/ojbutton',
    'ojs/ojselectsingle',
    'ojs/ojarraydataprovider',
    'ojs/ojradioset',
    'ojs/ojcheckboxset'
    
  ],//all needs to be defined here
  function(ko, InputText, Button, SelectSingle, ArrayDataProvider, RadioSet, CheckboxSet){//class
    function customersViewModel() {//cunstructor
      this.userName=ko.observable("Kalash Srivastava");
      this.firstName=ko.observable("Kalash");
      this.lastName=ko.observable("Srivastava");
      this.customerType = [
        { value: 'O', label: 'Permanent' },
        { value: 'C', label: 'Contractual' },
        { value: 'F', label: 'Freelance' },
        { value: 'V', label: 'Vendor' }
      ];

      this.dataProvider = new ArrayDataProvider(this.customerType,{
              keyAttributes: 'value'

      })

      this.selectVal = 'F';

      this.gender = ko.observable("Male");
      this.visitPurpose = ko.observableArray([]);

  }
  
  return customersViewModel;//no need to create new, this helps in instantiate the page
}
)