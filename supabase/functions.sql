-- #############################################################################
-- # Dashboard Analytics Functions
-- #############################################################################

-- 1. Get count of videos per status
CREATE OR REPLACE FUNCTION get_status_distribution()
RETURNS TABLE(status TEXT, count BIGINT) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p."Statut"::TEXT AS status,
    COUNT(p.id) AS count
  FROM
    public.planning_videos p
  GROUP BY
    p."Statut"
  ORDER BY
    CASE p."Statut"
      WHEN 'À écrire' THEN 1
      WHEN 'En cours d’écriture' THEN 2
      WHEN 'À tourner' THEN 3
      WHEN 'À monter' THEN 4
      WHEN 'À poster' THEN 5
      WHEN 'OK' THEN 6
      ELSE 7
    END;
END;
$$ LANGUAGE plpgsql;


-- 2. Get count of videos per type
CREATE OR REPLACE FUNCTION get_type_distribution()
RETURNS TABLE(type TEXT, count BIGINT) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p."Type principal"::TEXT AS type,
    COUNT(p.id) AS count
  FROM
    public.planning_videos p
  WHERE
    p."Type principal" IS NOT NULL
  GROUP BY
    p."Type principal"
  ORDER BY
    count DESC;
END;
$$ LANGUAGE plpgsql;


-- 3. Get count of videos per priority
CREATE OR REPLACE FUNCTION get_priority_distribution()
RETURNS TABLE(priority TEXT, count BIGINT) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p."Priorité"::TEXT AS priority,
    COUNT(p.id) AS count
  FROM
    public.planning_videos p
  WHERE
    p."Priorité" IS NOT NULL
  GROUP BY
    p."Priorité"
  ORDER BY
    CASE p."Priorité"
      WHEN 'Haute' THEN 1
      WHEN 'Moyenne' THEN 2
      WHEN 'Basse' THEN 3
      ELSE 4
    END;
END;
$$ LANGUAGE plpgsql;
