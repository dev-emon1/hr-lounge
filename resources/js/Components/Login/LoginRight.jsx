import { Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function LoginRight() {
    const { user, generals, flash } = usePage().props;
    // const item = generals || [];
    const item = generals[0] || {};
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
        recaptcha: "", // Add recaptcha to the form data
    });
    // console.log(item)

    useEffect(() => {
        return () => {
            reset("password");
        };
    }, []);

    // Store reCAPTCHA response in form data
    const onChange = (value) => {
        setData("recaptcha", value);
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!data.recaptcha) {
            alert("Please complete the reCAPTCHA.");
            return;
        }
        post(route("login"));
    };

    // State variable to track password visibility
    const [showPassword, setShowPassword] = useState(false);
    // Function to toggle password visibility
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="auth-full-page-content d-flex p-sm-2">
            <div className="w-75 m-auto">
                <div className="d-flex flex-column">
                    <div className="mb-2 mb-md-6 text-center">
                        <a className="d-block auth-logo">
                            <img
                                // src="assets/images/logo.jpg"
                                src={`/images/theme/${item.logo}`}
                                alt="Logo"
                                height={40}
                            />
                        </a>
                    </div>
                    <div className="auth-content my-auto">
                        {user ? (
                            <div className="text-center">
                                <p className="text-muted mt-2 h3">
                                    Welcome back, {user.name}!
                                </p>
                                {/* <div className="d-flex justify-content-end mt-3"> */}
                                <div className="mt-3">
                                    <Link
                                        href={route("dashboard")}
                                        className="btn btn-info"
                                    >
                                        Dashboard
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="text-center">
                                    <p className="text-muted h3">
                                        Welcome to HR Lounge
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-muted">
                                        Please sign in with your credentials
                                    </p>
                                </div>
                                {/* Display error message if account is inactive */}
                                {errors.status && (
                                    <div className="alert alert-danger">
                                        {errors.status}
                                    </div>
                                )}
                                {/* {flash.success && (
                                    <div className="alert alert-success">{flash.success}</div>
                                )} */}
                                <form className="mt-4 pt-2" onSubmit={submit}>
                                    <div className="mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="email"
                                            name="email"
                                            placeholder="Email or Username"
                                            value={data.email}
                                            autoComplete="username"
                                            isFocused={true}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                        />
                                        {errors.email && (
                                            <div className="text-danger">
                                                {errors.email}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3">
                                        <div className="input-group auth-pass-inputgroup">
                                            <input
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                className="form-control"
                                                id="password"
                                                name="password"
                                                placeholder="Password"
                                                aria-label="Password"
                                                aria-describedby="password-addon"
                                                value={data.password}
                                                autoComplete="current-password"
                                                onChange={(e) =>
                                                    setData(
                                                        "password",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.password && (
                                                <div className="text-danger">
                                                    {errors.password}
                                                </div>
                                            )}
                                            <button
                                                onClick={
                                                    togglePasswordVisibility
                                                }
                                                className="btn btn-light shadow-none ms-0"
                                                type="button"
                                                id="password-addon"
                                            >
                                                <i
                                                    className={`mdi ${
                                                        showPassword
                                                            ? "mdi-eye-off-outline"
                                                            : "mdi-eye-outline"
                                                    }`}
                                                />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="row mb-3 mt-3">
                                        <div className="col">
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id="remember"
                                                    name="remember"
                                                    checked={data.remember}
                                                    onChange={(e) =>
                                                        setData(
                                                            "remember",
                                                            e.target.checked
                                                        )
                                                    }
                                                />
                                                <label
                                                    className="form-check-label"
                                                    htmlFor="remember-check"
                                                >
                                                    Remember me
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <ReCAPTCHA
                                            sitekey="6LdGJzkqAAAAAIBSBmczGUe8ml4uPemhhs_Cw4ni"
                                            onChange={onChange}
                                        />
                                        {errors.recaptcha && (
                                            <div className="text-danger">
                                                {errors.recaptcha}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3">
                                        <button
                                            className="btn btn-primary w-100 waves-effect waves-light"
                                            type="submit"
                                            disabled={processing}
                                        >
                                            {processing ? (
                                                <>
                                                    <span
                                                        className="spinner-border spinner-border-sm mx-2"
                                                        role="status"
                                                        aria-hidden="true"
                                                    ></span>
                                                    Accessing...
                                                </>
                                            ) : (
                                                "Log In"
                                            )}
                                        </button>
                                    </div>
                                </form>
                                <div className="mt-3 text-center">
                                    <p className="text-muted mb-0">
                                        Forget password?
                                        <Link
                                            href={route("forget.password.get")}
                                            className="text-primary fw-semibold m-2"
                                        >
                                            Reset now
                                        </Link>
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                    <div className="mt-4 mt-md-3 text-center">
                        <p className="mb-0">
                            <span className="p-2">© HR Lounge.</span>
                            Developed by{" "}
                            <a
                                href="https://aaconsultingtech.com"
                                target="_blank"
                            >
                                A &amp; A Consulting Limited
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
