// Seit 13.12.2026 liegt die SSF-Datenbank im Supabase-Projekt des Knowledge Graph
// (kueper-knowledge-graph, ehuoafluxkmizvatmyzt) als eigenes Schema "ssf" statt in einem
// eigenen Projekt (Kostensenkung, Entscheidung Thomas). Alle Clients müssen dieses Schema nutzen.
export const SSF_DB_SCHEMA = 'ssf' as const;
