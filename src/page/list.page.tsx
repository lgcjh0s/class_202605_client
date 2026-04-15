import { useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { stateApprNo } from "../component/atom.component";
import { IApprData } from "../interface/layout.interface";
import { http } from "../tool/http.tool";

const List = () => {

    useEffect(() => {
    }, []);

    const login = async () => {

    };

    const getApprList = async () => {
    };

    const moveDetail = (apprNo: number) => {
    };

    return (
        <div>
            <ul className="usage">
            </ul>
        </div>
    )
};

export default List;