import React, { useEffect } from "react";
import { usePage } from "@inertiajs/react";
import { FamilyInfoProvider, useFamilyInfo } from "../../Providers/FamilyInfoProvider";
import DependDetails from "./DependDetails";
import EmergencyDetails from "./EmergencyDetails";
import NomineeDetails from "./NomineeDetails";

export default function FamilyInfo() {
    const { props } = usePage();
    const { user, employee, genders, relations, familyInfo: initialFamilyInfo } = props;

    return (
        <FamilyInfoProvider initialData={initialFamilyInfo}>
            <DependDetails genders={genders} relations={relations}></DependDetails>
            <EmergencyDetails genders={genders} relations={relations}></EmergencyDetails>
            <NomineeDetails genders={genders} relations={relations}></NomineeDetails>
        </FamilyInfoProvider>
    );
}
