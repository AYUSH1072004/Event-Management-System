import { useState } from "react";
import api from "../../api/axios";

const FIXED_AMOUNT = 500;

const PaymentForm = () => {
  const [form, setForm] = useState({
    mobile: "",
    surname: "",
    name: "",
    dob: "",
    gender: "",
    email: "",
    confirmEmail: "",
    password: "",
    address: "",
    state: "",
    city: "",
    pincode: "",
    ciap: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  /* ---------- Load Razorpay ---------- */
  const loadRazorpay = () => {
    return new Promise((resolve, reject) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error("Razorpay SDK failed"));
      document.body.appendChild(script);
    });
  };

  /* ---------- Input change ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mobile
    if (name === "mobile") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
      setForm({ ...form, mobile: value });
      return;
    }

    if (name === "ciap") {
      const upper = value.toUpperCase();

      // delete / backspace natural
      if (upper.length < form.ciap.length) {
        setForm({ ...form, ciap: upper });
        return;
      }

      // sirf A-Z aur digits
      const raw = upper.replace(/[^A-Z0-9]/g, "");

      let formatted = "";

      // L/
      if (raw.length >= 1) {
        formatted = raw[0] + "/";
      }

      // L/2  OR  L/2025
      if (raw.length >= 2) {
        formatted = raw[0] + "/" + raw.slice(1, 5);
      }

      // L/2025/
      if (raw.length >= 5) {
        formatted = raw[0] + "/" + raw.slice(1, 5) + "/";
      }

      // L/2025/Y-
      if (raw.length >= 6) {
        formatted = raw[0] + "/" + raw.slice(1, 5) + "/" + raw[5] + "-";
      }

      // L/2025/Y-1...
      if (raw.length >= 7) {
        formatted =
          raw[0] + "/" + raw.slice(1, 5) + "/" + raw[5] + "-" + raw.slice(6);
      }

      setForm({ ...form, ciap: formatted });
      return;
    }

    // Pincode
    if (name === "pincode") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 6) return;
      setForm({ ...form, pincode: value });
      return;
    }

    // DOB (typing + picker both)
    if (name === "dob") {
      setForm({ ...form, dob: value });
      return;
    }

    // Default
    setForm({ ...form, [name]: value });
  };

  /* ---------- Validate form ---------- */
  const validateForm = () => {
    const e = {};

    if (!form.mobile || !/^[0-9]{10}$/.test(form.mobile))
      e.mobile = "Mobile must be 10 digits";

    if (!form.surname.trim()) e.surname = "Surname is required";

    if (!form.name.trim()) e.name = "Name is required";

    if (!form.dob) {
      e.dob = "Date of birth is required";
    }

    if (!form.gender) e.gender = "Please select gender";

    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Invalid email";

    if (!form.confirmEmail) e.confirmEmail = "Confirm email required";
    else if (form.email !== form.confirmEmail)
      e.confirmEmail = "Emails do not match";

    if (!form.password || form.password.length < 6)
      e.password = "Minimum 6 characters required";

    if (!form.address.trim()) e.address = "Address is required";
    if (!form.state.trim()) e.state = "State is required";
    if (!form.city.trim()) e.city = "City is required";

    if (!/^[0-9]{6}$/.test(form.pincode))
      e.pincode = "Pincode must be 6 digits";

    if (form.ciap && !/^[A-Z]\/[A-Z0-9]{4}\/[A-Z]-[0-9]+$/.test(form.ciap)) {
      e.ciap = "CIAP format: A/1234/B-123";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ---------- Submit + Payment ---------- */
  const handlePayment = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    try {
      setLoading(true);
      await loadRazorpay();

      const orderRes = await api.post("/api/create-order");
      const { order_id } = orderRes.data;

      if (!order_id) {
        setError("Order creation failed");
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: FIXED_AMOUNT * 100,
        currency: "INR",
        name: "GPICC",
        description: "Registration Payment",
        order_id,

        prefill: {
          name: form.name,
          email: form.email,
          contact: form.mobile,
        },

        handler: async (response) => {
          try {
            await api.post("/api/submit-form", {
              ...form,
              mobile: form.mobile.replace(/^0+/, ""),
              payment_id: response.razorpay_payment_id,
              order_id: response.razorpay_order_id,
              signature: response.razorpay_signature,
            });
            setSuccess(true);
          } catch (err) {
            setError(
              err.response?.data?.error || "Payment verification failed"
            );
          }
        },

        modal: {
          ondismiss: () => setLoading(false),
        },

        theme: { color: "#2563eb" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  /* ---------- Success UI ---------- */
  if (success) {
    return (
      <div className="max-w-md mx-auto mt-12 p-6 rounded-xl shadow bg-green-100 dark:bg-green-900 text-center">
        <h2 className="text-lg sm:text-xl font-semibold text-green-700 dark:text-green-300">
          Payment Successful ✅
        </h2>
        <p className="mt-2 text-sm sm:text-base dark:text-green-200">
          Registration & payment saved successfully.
        </p>
      </div>
    );
  }

  /* ---------- Form UI ---------- */
  return (
    <form
      onSubmit={handlePayment}
      className="max-w-6xl mx-auto mt-8 sm:mt-12 p-4 sm:p-6 md:p-8 rounded-xl shadow bg-white dark:bg-gray-900"
    >
      <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-6 text-center dark:text-white">
        Registration Form
      </h2>

      {/* FORM GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          ["mobile", "Mobile *"],
          ["surname", "Surname *"],
          ["name", "Name *"],
          ["dob", "DOB *", "date"],
          ["email", "Email *", "email"],
          ["confirmEmail", "Confirm Email *", "email"],
          ["state", "State *"],
          ["city", "City *"],
          ["pincode", "Pincode *"],
        ].map(([name, label, type = "text"]) => (
          <div key={name} className="flex flex-col">
            <label className="text-xs sm:text-sm mb-1 dark:text-gray-300">
              {label}
            </label>
            <input
              type={type}
              name={name}
              value={form[name]}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm sm:text-base rounded border dark:bg-gray-800 dark:text-white"
            />
            {errors[name] && (
              <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
            )}
          </div>
        ))}

        {/* Address */}
        <div className="sm:col-span-2 lg:col-span-3">
          <label className="text-xs sm:text-sm mb-1 dark:text-gray-300">
            Address
          </label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 text-sm sm:text-base rounded border dark:bg-gray-800 dark:text-white"
          />
          {errors.address && (
            <p className="text-red-500 text-xs mt-1">{errors.address}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label className="text-xs sm:text-sm mb-1 dark:text-gray-300">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm sm:text-base rounded border dark:bg-gray-800 dark:text-white"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label className="text-xs sm:text-sm mb-1 dark:text-gray-300">
            CIAP
          </label>
          <input
            name="ciap"
            value={form.ciap}
            placeholder="_/____/_-__"
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm sm:text-base rounded border dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      {/* Gender */}
      <div className="mt-6">
        <label className="text-xs sm:text-sm dark:text-gray-300">
          Gender *
        </label>
        <div className="flex gap-6 mt-2 text-sm sm:text-base dark:text-white">
          {["Male", "Female"].map((g) => (
            <label key={g} className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value={g}
                checked={form.gender === g}
                onChange={handleChange}
              />
              {g}
            </label>
          ))}
          {errors.gender && (
            <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
          )}
        </div>
      </div>

      {/* Submit */}
      <div className="mt-8 flex justify-center sm:justify-end">
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm sm:text-base"
        >
          {loading ? "Processing..." : "Pay ₹500 & Register"}
        </button>
      </div>
    </form>
  );
};

export default PaymentForm;
