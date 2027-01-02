"use client";

import { Button, Modal } from "@heroui/react";
import { FiPlus } from "react-icons/fi";
import CompanyRegisterForm from "./CompanyRegisterForm";

// Button that opens a modal with the company register form
const CompanyRegisterModal = ({ recruiter, company}) => {
  return (
    <Modal>
      <Button className="mt-6 bg-[#5C53FE] hover:bg-[#4A41E0]">
        <FiPlus /> Register Company
      </Button>

      <Modal.Backdrop>
        <Modal.Container scroll="inside">
          <Modal.Dialog className="border border-white/10 bg-[#111111] text-white sm:max-w-3xl">
            <Modal.CloseTrigger />

            <Modal.Header className="border-b border-white/10 pb-4">
              <Modal.Heading className="text-2xl font-bold text-white">Configure Workspace Platform</Modal.Heading>
            </Modal.Header>

            <Modal.Body>
              <div className="p-1">
                <CompanyRegisterForm  recruiter={ recruiter} company={company} />
              </div>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default CompanyRegisterModal;