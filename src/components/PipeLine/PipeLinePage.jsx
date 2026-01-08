import { useContext } from "react";
import { CRMContext } from "../../context/CRMContext.js";
import DealCard from "./DealCard.jsx";
import StageColumn from "./StageColumn.jsx";

const stages = ["lead", "qualified", "negotiation", "won"];

export default function PipeLinePage() {
  const { state, dispatch } = useContext(CRMContext);

  function moveDeal(deal) {
    const index = stages.indexOf(deal.stage);
    if (index === stages.length - 1) return;

    dispatch({
      type: "MOVE_DEAL",
      payload: {
        id: deal.id,
        stage: stages[index + 1]
      }
    });
  }

  return (
    <>
      <DealCard />

      <div className="grid grid-cols md:grid-cols-4 gap-4">
        {stages.map(stage => (
          <StageColumn
            key={stage}
            stage={stage}
            deals={state.deals.filter(d => d.stage === stage)}
            onMove={moveDeal}
          />
        ))}
      </div>
    </>
  );

}