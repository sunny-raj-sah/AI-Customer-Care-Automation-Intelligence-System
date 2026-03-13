const Query = require("../models/Query");

const generateInsights = async () => {

  const data = await Query.aggregate([
    {
      $group: {
        _id: "$category",
        count: { $sum: 1 }
      }
    }
  ]);

  const total = data.reduce((sum, item) => sum + item.count, 0);

  const insights = data.map(item => {

    const percentage = ((item.count / total) * 100).toFixed(2);

    let recommendation = "";

    if (item._id === "Order Tracking") {
      recommendation = "Implement automated order tracking notifications via WhatsApp or Email.";
    }

    else if (item._id === "Delivery Delay") {
      recommendation = "Send proactive delivery delay alerts and real-time shipment updates.";
    }

    else if (item._id === "Refund Request") {
      recommendation = "Automate refund status updates and provide self-service refund tracking.";
    }

    else if (item._id === "Payment Failure") {
      recommendation = "Add automatic payment retry and clearer payment failure notifications.";
    }

    else if (item._id === "Product Complaint") {
      recommendation = "Create an automated product complaint form with image upload and quick replacement options.";
    }

    else if (item._id === "Subscription Issue") {
      recommendation = "Provide an automated subscription management portal and renewal reminders.";
    }

    else {
      recommendation = "Use AI chatbot responses to handle frequently asked questions.";
    }

    return {
      category: item._id,
      percentage,
      recommendation
    };

  });

  return insights;
};

module.exports = { generateInsights };