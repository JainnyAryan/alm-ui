define([
    'knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojknockout',
    'ojs/ojtable',
    'ojs/ojbutton'
], function (ko, ArrayDataProvider) {

    function LoanActivityViewModel() {
        const self = this;

        self.loanActivityList = ko.observableArray([]);
        self.loanActivityDataProvider = new ArrayDataProvider(self.loanActivityList, { keyAttributes: 'recordId' });

        self.statusMessage = ko.observable('');

        self.fetchLoanActivity = async () => {
            self.statusMessage('Loading loan records...');
            try {
                const response = await fetch('http://localhost:8080/demo1/getLoanActivityRecord');
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                const data = await response.json();
                self.loanActivityList(data);
                self.statusMessage(`Fetched ${data.length} loan record(s).`);
            } catch (error) {
                console.error('Error fetching loan records:', error);
                self.statusMessage('Failed to fetch loan activity records.');
            }
        };
    }

    return LoanActivityViewModel;
});
