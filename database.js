
async function loadCloudData() {
  const { data: { user }, error: authError } =
    await supabaseClient.auth.getUser();

  if (authError) throw authError;
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabaseClient
    .from("user_app_data")
    .select("app_data")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) throw error;

  return data?.app_data || {
    dreams: {},
    themes: {},
    tasks: {},
    memories: {},
    intentions: {},
    moods: {},
    mindful: {}
  };
}

async function saveCloudData(appState) {
  const { data: { user }, error: authError } =
    await supabaseClient.auth.getUser();

  if (authError) throw authError;
  if (!user) throw new Error("Not authenticated");

  const { error } = await supabaseClient
    .from("user_app_data")
    .upsert({
      user_id: user.id,
      app_data: appState,
      updated_at: new Date().toISOString()
    });

  if (error) throw error;
}
