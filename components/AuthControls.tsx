"use client";

import { Show, SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

const AuthControls = () => {
  const { user } = useUser();
  const displayName =
    user?.firstName ?? user?.username ?? user?.primaryEmailAddress?.emailAddress;

  return (
    <div className="flex items-center gap-3">
      <Show when="signed-out">
        <SignInButton>
          <button className="nav-btn">Sign in</button>
        </SignInButton>
        <SignUpButton>
          <button className="btn-primary px-4 py-2 text-sm">Sign up</button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <UserButton />
        {displayName ? (
          <Link className="nav-user-name" href="/subscriptions">
            {displayName}
          </Link>
        ) : null}
      </Show>
    </div>
  );
};

export default AuthControls;
