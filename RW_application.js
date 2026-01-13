function amusementParkBooth(customerType, duration, choice) {
    var viewerPassRate = 600; // Price per hour for Viewer Pass
    var ridePassRate = 1500; // Price per hour for Ride Pass
    var totalCost = 0;
    // Rounding duration up to the next hour
    var hours = Math.ceil(duration);
    switch (customerType.toLowerCase()) {
        case "viewer":
            if (hours > 0) {
                console.log("Viewer Pass issued.");
                console.log("Choose from the following:");
                console.log("1. Flower World");
                console.log("2. Science House");
                console.log("3. Horror House");
                if (choice === 1) {
                    console.log("You chose Flower World.");
                }
                else if (choice === 2) {
                    console.log("You chose Science House.");
                }
                else if (choice === 3) {
                    console.log("You chose Horror House.");
                }
                else {
                    console.log("Invalid choice.");
                    return;
                }
                totalCost = viewerPassRate * hours;
                console.log("Total duration: ".concat(hours, " hour(s). Total cost: \u20B9").concat(totalCost));
            }
            else {
                console.log("Invalid duration. Please enter a valid number of hours.");
            }
            break;
        case "rider":
            if (hours > 0) {
                console.log("Ride Pass issued.");
                console.log("Choose from the following rides:");
                console.log("1. Ferris Wheel");
                console.log("2. Cup and Saucer");
                console.log("3. Rollercoaster");
                if (choice === 1) {
                    console.log("You chose Ferris Wheel.");
                }
                else if (choice === 2) {
                    console.log("You chose Cup and Saucer.");
                }
                else if (choice === 3) {
                    console.log("You chose Rollercoaster.");
                }
                else {
                    console.log("Invalid choice.");
                    return;
                }
                totalCost = ridePassRate * hours;
                console.log("Total duration: ".concat(hours, " hour(s). Total cost: \u20B9").concat(totalCost));
            }
            else {
                console.log("Invalid duration. Please enter a valid number of hours.");
            }
            break;
        default:
            console.log("Invalid customer type. Please choose 'viewer' or 'rider'.");
    }
}
// Test Cases
amusementParkBooth("viewer", 0.75, 1); // Viewer, 45 mins, Flower World
amusementParkBooth("rider", 1.2, 3); // Rider, 1 hr 12 mins, Rollercoaster
amusementParkBooth("viewer", 2, 2); // Viewer, 2 hrs, Science House
amusementParkBooth("rider", 0.4, 4); // Rider, Invalid choice
amusementParkBooth("VIP", 1, 1); // Invalid customer type
