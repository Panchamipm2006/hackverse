from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Agentic Supply Chain AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EventInput(BaseModel):
    event: str

class PipelineResponse(BaseModel):
    risk_level: str
    risk_score: int
    reason: str
    prediction: str
    impact_level: str
    decision: str
    autonomy: str
    action_taken: str
    system_status: str
    final_explanation: str

class RiskMonitoringAgent:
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
        return {"Risk Level": risk_level, "Risk Score": risk_score, "Reason": reason}

class RiskPredictionAgent:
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
        return {"Prediction": prediction, "Impact Level": impact_level}

class DecisionMakingAgent:
    def process(self, prediction_data: dict):
        impact_level = prediction_data["Impact Level"]
        if impact_level == "High":
            decision = "Switch supplier and reroute logistics"
        elif impact_level == "Medium":
            decision = "Adjust delivery schedule"
        else:
            decision = "Continue normal operation"
        return {"Decision": decision, "Autonomy": "Action executed automatically without human intervention"}

class LogisticsExecutionAgent:
    def process(self, decision_data: dict):
        decision = decision_data["Decision"]
        if "Switch supplier" in decision:
            action_taken = "Supplier B selected, new route activated"
        elif "Adjust delivery" in decision:
            action_taken = "Delivery delayed by 24 hours"
        else:
            action_taken = "Normal operations maintained"
        return {"Action Taken": action_taken, "System Status": "Updated successfully"}

class NotificationAgent:
    def process(self, risk_data: dict, prediction_data: dict, decision_data: dict, logistics_data: dict):
        reason = risk_data["Reason"]
        decision = decision_data["Decision"]
        explanation = f"Because of a {reason.lower()}, the system decided to {decision.lower()}."
        return {"Final Explanation": explanation}


@app.post("/api/process", response_model=PipelineResponse)
def process_supply_chain_event(input_data: EventInput):
    input_text = input_data.event
    
    risk_output = RiskMonitoringAgent().process(input_text)
    prediction_output = RiskPredictionAgent().process(risk_output)
    decision_output = DecisionMakingAgent().process(prediction_output)
    logistics_output = LogisticsExecutionAgent().process(decision_output)
    notification_output = NotificationAgent().process(
        risk_output, prediction_output, decision_output, logistics_output
    )
    
    return PipelineResponse(
        risk_level=risk_output["Risk Level"],
        risk_score=risk_output["Risk Score"],
        reason=risk_output["Reason"],
        prediction=prediction_output["Prediction"],
        impact_level=prediction_output["Impact Level"],
        decision=decision_output["Decision"],
        autonomy=decision_output["Autonomy"],
        action_taken=logistics_output["Action Taken"],
        system_status=logistics_output["System Status"],
        final_explanation=notification_output["Final Explanation"],
    )
