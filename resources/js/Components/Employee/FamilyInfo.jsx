import DependDetails from "./DependDetails";
import EmergencyDetails from "./EmergencyDetails";
import NomineeDetails from "./NomineeDetails";

export default function FamilyInfo({user,employee,genders,relations}) {
    return (
        <div>
            <DependDetails genders={genders} relations={relations}></DependDetails>
            <EmergencyDetails genders={genders} relations={relations}></EmergencyDetails>
            <NomineeDetails genders={genders} relations={relations}></NomineeDetails>
        </div>
    );
}
