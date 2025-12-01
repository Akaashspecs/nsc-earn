"use client";

import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";

export default function IncomeForm() {
  const initialValues = {
    aeps: 1,
    moneytransfer: 1,
    microatm: 1,
    indonepal: 1,
    airticket: 1,
    irctc_ac: 1,
    irctc_nonac: 1,
    bus: 1,
    billpay: 1,
    recharge: 1,
    lic: 1,
    vehicleins: 1,
    shopins: 1,
    accins: 1,
    pancard: 1,
    incomecert: 1,
    castecert: 1,
    domicilecert: 1,
  };

  const validationSchema = Yup.object().shape(
    Object.fromEntries(
      Object.keys(initialValues).map((key) => [
        key,
        Yup.number().min(0, "Must be 0 or more").required("Required"),
      ])
    )
  );

  const handleSubmit = (values) => {
    console.log("Form submitted: ", values);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form id="incomeForm" className="income-calc-form space-y-8">
        {/* Banking Services */}
        <div className="services-section">
          <h3>Banking Services</h3>

          <ServiceInput
            label="Aadhaar ATM – AePS"
            name="aeps"
            subtitle="Avg transaction of ₹3000"
          />
          <ServiceInput
            label="Money Transfer"
            name="moneytransfer"
            subtitle="Avg transaction of ₹5000"
          />
          <ServiceInput
            label="Micro ATM"
            name="microatm"
            subtitle="Avg transaction of ₹3500"
          />
          <ServiceInput
            label="Indo Nepal MR"
            name="indonepal"
            subtitle="Avg transaction of ₹10000"
          />
        </div>

        {/* Travel Services */}
        <div className="services-section">
          <h3>Travel Services</h3>

          <ServiceInput
            label="Air Ticketing"
            name="airticket"
            subtitle="Avg transaction of ₹3500"
          />

          <div className="service-block">
            <div className="service-title">IRCTC</div>
            <div className="service-subtitle">AC: ₹40 | Non-AC: ₹20</div>

            <div className="flex gap-4 mt-2">
              <ServiceInput label="AC Tickets" name="irctc_ac" noTitle />
              <ServiceInput label="Non-AC Tickets" name="irctc_nonac" noTitle />
            </div>
          </div>

          <ServiceInput
            label="Bus Ticketing"
            name="bus"
            subtitle="Avg transaction of ₹3500"
          />
        </div>

        {/* Utility Services */}
        <div className="services-section">
          <h3>Utility Services</h3>

          <ServiceInput
            label="Bill Payment"
            name="billpay"
            subtitle="Avg transaction of ₹3500"
          />
          <ServiceInput
            label="Mobile & DTH Recharge"
            name="recharge"
            subtitle="Avg transaction of ₹250"
          />
          <ServiceInput
            label="LIC Premium Payment"
            name="lic"
            subtitle="Avg transaction of ₹2000"
          />
        </div>

        {/* Insurance */}
        <div className="services-section">
          <h3>Insurance</h3>

          <ServiceInput
            label="Vehicle Insurance"
            name="vehicleins"
            subtitle="Avg transaction of ₹1000"
          />
          <ServiceInput
            label="Shop Insurance"
            name="shopins"
            subtitle="Avg transaction of ₹552"
          />
          <ServiceInput
            label="Accidental Insurance"
            name="accins"
            subtitle="Avg transaction of ₹249"
          />
        </div>

        {/* Other Services */}
        <div className="services-section">
          <h3>Other Services</h3>

          <ServiceInput
            label="Pan Card"
            name="pancard"
            subtitle="Avg transaction of ₹107"
          />
        </div>

        {/* Certificate Services */}
        <div className="services-section">
          <h3 className="service-group-title">Certificate Services</h3>

          <ServiceInput
            label="Income Certificate"
            name="incomecert"
            subtitle="Avg ₹20"
          />
          <ServiceInput
            label="Caste Certificate"
            name="castecert"
            subtitle="Avg ₹20"
          />
          <ServiceInput
            label="Domicile Certificate"
            name="domicilecert"
            subtitle="Avg ₹20"
          />
        </div>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </Form>
    </Formik>
  );
}

function ServiceInput({ label, subtitle, name, noTitle = false }) {
  return (
    <div className="service-block">
      {!noTitle && <div className="service-title">{label}</div>}
      {!noTitle && <div className="service-subtitle">{subtitle}</div>}

      <Field
        type="number"
        name={name}
        min="0"
        className="service-input-modern"
      />

      <ErrorMessage
        name={name}
        component="div"
        className="text-red-500 text-sm"
      />
    </div>
  );
}
