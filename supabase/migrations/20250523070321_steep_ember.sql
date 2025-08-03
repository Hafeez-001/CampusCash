/*
  # Resume Builder Schema

  1. New Tables
    - `resumes`
      - Core resume information and metadata
    - `education_entries`
      - Educational background entries
    - `experience_entries`
      - Work experience entries
    - `skills`
      - User skills with proficiency levels
    - `projects`
      - Portfolio projects
    - `certifications`
      - Professional certifications
    - `languages`
      - Language proficiency
    - `schedules`
      - Academic schedules and availability

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

-- Create resume templates table
CREATE TABLE IF NOT EXISTS resume_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  thumbnail_url text,
  html_structure text NOT NULL,
  css_styles text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create resumes table
CREATE TABLE IF NOT EXISTS resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  template_id uuid REFERENCES resume_templates(id),
  title text NOT NULL,
  summary text,
  photo_url text,
  color_scheme jsonb,
  is_public boolean DEFAULT false,
  share_token text UNIQUE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create education entries table
CREATE TABLE IF NOT EXISTS education_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE,
  institution text NOT NULL,
  degree text NOT NULL,
  field text NOT NULL,
  start_date date,
  end_date date,
  gpa decimal(3,2),
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create experience entries table
CREATE TABLE IF NOT EXISTS experience_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE,
  company text NOT NULL,
  position text NOT NULL,
  start_date date,
  end_date date,
  is_current boolean DEFAULT false,
  description text,
  achievements text[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE,
  name text NOT NULL,
  category text,
  proficiency level_enum DEFAULT 'intermediate',
  created_at timestamptz DEFAULT now()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  url text,
  start_date date,
  end_date date,
  technologies text[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create certifications table
CREATE TABLE IF NOT EXISTS certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE,
  name text NOT NULL,
  issuer text NOT NULL,
  issue_date date,
  expiry_date date,
  credential_id text,
  url text,
  created_at timestamptz DEFAULT now()
);

-- Create languages table
CREATE TABLE IF NOT EXISTS languages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id uuid REFERENCES resumes(id) ON DELETE CASCADE,
  name text NOT NULL,
  proficiency level_enum DEFAULT 'intermediate',
  created_at timestamptz DEFAULT now()
);

-- Create schedules table
CREATE TABLE IF NOT EXISTS schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  start_time timestamptz NOT NULL,
  end_time timestamptz NOT NULL,
  recurrence text,
  type text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE education_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage their own resumes"
  ON resumes
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can manage their resume education entries"
  ON education_entries
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ));

CREATE POLICY "Users can manage their resume experience entries"
  ON experience_entries
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ));

CREATE POLICY "Users can manage their resume skills"
  ON skills
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ));

CREATE POLICY "Users can manage their resume projects"
  ON projects
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ));

CREATE POLICY "Users can manage their resume certifications"
  ON certifications
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ));

CREATE POLICY "Users can manage their resume languages"
  ON languages
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM resumes WHERE id = resume_id AND user_id = auth.uid()
  ));

CREATE POLICY "Users can manage their schedules"
  ON schedules
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_resumes_updated_at
  BEFORE UPDATE ON resumes
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_education_entries_updated_at
  BEFORE UPDATE ON education_entries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_experience_entries_updated_at
  BEFORE UPDATE ON experience_entries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_schedules_updated_at
  BEFORE UPDATE ON schedules
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();