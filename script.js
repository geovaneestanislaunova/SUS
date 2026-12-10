import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mivtaiushkeahhufawpy.supabase.co';
const supabaseKey = 'sb_publishable_EkwDdlTKS7gcu4kH1WvaBw_yxPTw41h';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Consultar dados de uma tabela
const { data, error } = await supabase
  .from('instrumentos')
  .select('*');