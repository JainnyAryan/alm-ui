define([
    'knockout',
    'ojs/ojinputnumber',
    'ojs/ojbutton',
    'ojs/ojformlayout',
    'ojs/ojmessage'
], function (ko) {
    function GetLcrViewModel() {
        const self = this;

        self.forwardPredictionDays = ko.observable();
        self.defaultRate = ko.observable();
        self.dailyWithdrawalRate = ko.observable();
        self.assetRateChange = ko.observable();
        self.liabilityRateChange = ko.observable();

        self.submitMessage = ko.observable('');

        self.submitGetLcr = async () => {
            self.submitMessage('');

            // Basic validation
            if (
                !self.forwardPredictionDays() ||
                self.defaultRate() === undefined ||
                self.dailyWithdrawalRate() === undefined ||
                self.assetRateChange() === undefined ||
                self.liabilityRateChange() === undefined
            ) {
                self.submitMessage('Please fill in all required fields.');
                return;
            }

            const queryParams = new URLSearchParams({
                forwardPredictionDays: self.forwardPredictionDays(),
                defaultRate: self.defaultRate(),
                dailyWithdrawalRate: self.dailyWithdrawalRate(),
                assetRateChange: self.assetRateChange(),
                liabilityRateChange: self.liabilityRateChange()
            }).toString();

            try {
                const response = await fetch(`http://localhost:8080/demo1/getLcr?${queryParams}`, {
                    method: 'GET',
                    headers: {
                        'Accept': '*/*'
                    }
                });

                if (response.ok) {
                    const result = await response.text();
                    self.submitMessage('LCR Result: ' + result);
                } else {
                    const errorText = await response.text();
                    self.submitMessage('Failed: ' + errorText);
                }
            } catch (err) {
                console.error(err);
                self.submitMessage('Error fetching LCR.');
            }
        };
    }

    return GetLcrViewModel;
});
