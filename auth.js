
async function signUpWithEmail(name, email, password) {
  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${MOONLIT_APP_URL}/`,
      data: {
        display_name: name
      }
    }
  });

  if (error) throw error;

  // With email confirmation enabled, a session
  // may not exist until the user verifies their email.
  if (!data.session) {
    return {
      needsEmailConfirmation: true
    };
  }

  return {
    needsEmailConfirmation: false,
    user: data.user
  };
}

async function signInWithEmail(email, password) {
  const { data, error } =
    await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

  if (error) throw error;

  return data.user;
}

async function signOutFromMoonlit() {
  const { error } = await supabaseClient.auth.signOut();
  if (error) throw error;
}
