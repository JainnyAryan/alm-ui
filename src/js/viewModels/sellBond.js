define([
    'knockout',
    'ojs/ojinputnumber',
    'ojs/ojbutton',
    'ojs/ojformlayout',
    'ojs/ojmessage'
], function (ko) {
    function SellBondViewModel() {
        const self = this;

        self.customerId = ko.observable();
        self.liabilityId = ko.observable();
        self.submitMessage = ko.observable('');

        self.submitSellBond = async () => {
            self.submitMessage(''); // Clear previous message

            if (!self.customerId() || !self.liabilityId()) {
                self.submitMessage('Please fill in all required fields.');
                return;
            }

            // Prepare query parameters
            const queryParams = new URLSearchParams({
                customerId: self.customerId(),
                liabilityId: self.liabilityId()
            }).toString();

            try {
                const response = await fetch(`http://localhost:8080/demo1/sellBond?${queryParams}`, {
                    method: 'POST',
                    headers: {
                        'Accept': '*/*'
                    }
                });

                if (response.ok) {
                    const result = await response.text();
                    self.submitMessage('Sell successful! Response: ' + result);
                } else {
                    const errorText = await response.text();
                    self.submitMessage('Failed: ' + errorText);
                }
            } catch (err) {
                console.error(err);
                self.submitMessage('Error performing sell bond.');
            }
        };
    }

    return SellBondViewModel;
});
