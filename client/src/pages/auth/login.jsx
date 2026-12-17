import CommonForm from "@/components/common/form";
import { useToast } from "@/components/ui/use-toast";
import { loginFormControls } from "@/config";
import { loginUser } from "@/store/auth-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const initialState = {
  identifier: "",
  password: "",
};

function AuthLogin() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { t } = useTranslation();
  const localizedControls = loginFormControls.map((control) => ({
    ...control,
    label: t(`forms.${control.name}.label`),
    placeholder: t(`forms.${control.name}.placeholder`),
  }));

  function onSubmit(event) {
    event.preventDefault();

    dispatch(loginUser(formData)).then((data) => {
      if (data?.payload?.success) {
        toast({ title: data?.payload?.message });
      } else {
        toast({
          title: data?.payload?.message || t("auth.loginError"),
          variant: "destructive",
        });
      }
    });
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6 text-foreground">
      <div className="text-center">
        <h1 className="gradient-heading text-2xl font-black tracking-tight">
          {t("auth.loginTitle")}
        </h1>
      </div>

      <CommonForm
        formControls={localizedControls}
        buttonText={t("auth.login")}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />

      <div className="text-center">
        <p className="mt-2">
          {t("auth.noAccount")}{" "}
          <Link
            className="ms-2 font-black text-asugen-orange hover:underline"
            to="/auth/register"
          >
            {t("auth.register")}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AuthLogin;
