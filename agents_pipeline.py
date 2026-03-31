import json

class RiskMonitoringAgent:
    """
    1. Identify the disruption (flood, delay, strike, etc.)
    2. Assign risk level: Low, Medium, High
    3. Assign risk score (1–10)
    """
    def process(self, input_event: str):
        event = input_event.lower()
        if "flood" in event or "supplier failure" in event:
            risk_level = "High"
            risk_score = 9
            reason = "Major disruption detected"
        elif "delay" in event or "strike" in event:
            risk_level = "Medium"
            risk_score = 6
            reason = "Significant delay or operational issue"
        else:
            risk_level = "Low"
            risk_score = 2
            reason = "Minor issue detected"
            
        return {
            "Risk Level": risk_level,
            "Risk Score": risk_score,
            "Reason": reason
        }

class RiskPredictionAgent:
    """
    Predict the impact on the supply chain based on Risk Level and Risk Score.
    """
    def process(self, risk_data: dict):
        risk_level = risk_data["Risk Level"]
        if risk_level == "High":
            prediction = "Supplier failure, delivery delay, disruption"
            impact_level = "High"
        elif risk_level == "Medium":
            prediction = "Minor delay or inefficiency"
            impact_level = "Medium"
        else:
            prediction = "No major impact"
            impact_level = "Low"
            
        return {
            "Prediction": prediction,
            "Impact Level": impact_level
        }

class DecisionMakingAgent:
    """
    Make an autonomous decision WITHOUT asking for human approval based on Impact Level.
    """
    def process(self, prediction_data: dict):
        impact_level = prediction_data["Impact Level"]
        if impact_level == "High":
            decision = "Switch supplier and reroute logistics"
        elif impact_level == "Medium":
            decision = "Adjust delivery schedule"
        else:
            decision = "Continue normal operation"
            
        return {
            "Decision": decision,
            "Autonomy": "Action executed automatically without human intervention"
        }

class LogisticsExecutionAgent:
    """
    Simulate execution of the decision.
    """
    def process(self, decision_data: dict):
        decision = decision_data["Decision"]
        if "Switch supplier" in decision:
            action_taken = "Supplier B selected, new route activated"
        elif "Adjust delivery" in decision:
            action_taken = "Delivery delayed by 24 hours"
        else:
            action_taken = "Normal operations maintained"
            
        return {
            "Action Taken": action_taken,
            "System Status": "Updated successfully"
        }

class NotificationAgent:
    """
    Explain clearly in ONE sentence why the action was taken.
    """
    def process(self, risk_data: dict, prediction_data: dict, decision_data: dict, logistics_data: dict):
        reason = risk_data["Reason"]
        decision = decision_data["Decision"]
        explanation = f"Because of a {reason.lower()}, the system decided to {decision.lower()}."
        return {
            "Final Explanation": explanation
        }

def run_supply_chain_pipeline(input_event: str):
    print(f"\n{'='*50}")
    print(f"INPUT: {input_event}")
    print(f"{'='*50}")
    
    # 1. Risk Monitoring
    risk_agent = RiskMonitoringAgent()
    risk_output = risk_agent.process(input_event)
    print("\n[Risk Monitoring Agent]")
    print(json.dumps(risk_output, indent=2))
    
    # 2. Risk Prediction
    prediction_agent = RiskPredictionAgent()
    prediction_output = prediction_agent.process(risk_output)
    print("\n[Risk Prediction Agent]")
    print(json.dumps(prediction_output, indent=2))
    
    # 3. Decision Making
    decision_agent = DecisionMakingAgent()
    decision_output = decision_agent.process(prediction_output)
    print("\n[Decision-Making Agent]")
    print(json.dumps(decision_output, indent=2))
    
    # 4. Logistics Execution
    logistics_agent = LogisticsExecutionAgent()
    logistics_output = logistics_agent.process(decision_output)
    print("\n[Logistics Execution Agent]")
    print(json.dumps(logistics_output, indent=2))
    
    # 5. Notification
    notification_agent = NotificationAgent()
    notification_output = notification_agent.process(
        risk_output, prediction_output, decision_output, logistics_output
    )
    print("\n[Notification Agent]")
    print(json.dumps(notification_output, indent=2))
    
    print(f"\n{'='*50}")
    print(f"OUTPUT: {notification_output['Final Explanation']}")
    print(f"{'='*50}\n")

if __name__ == "__main__":
    # Test cases to demonstrate the different risk levels
    
    # Case 1: High Risk
    run_supply_chain_pipeline("A massive flood has hit the primary supplier's region")
    
    # Case 2: Medium Risk
    run_supply_chain_pipeline("There is a 3-day transit delay due to heavy traffic")
    
    # Case 3: Low Risk
    run_supply_chain_pipeline("A minor issue was found with one of the secondary packaging materials")
