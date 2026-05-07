class Employee < ApplicationRecord
  validates :full_name, :job_title, :country, :salary, presence: true

  scope :by_country, ->(country) { where(country: country) }
  scope :by_job_title, ->(title) { where(job_title: title) }

  def self.salary_stats(country)
    employees = by_country(country)

    {
      min_salary: employees.minimum(:salary),
      max_salary: employees.maximum(:salary),
      avg_salary: employees.average(:salary).to_f.round(2)
    }
  end

  def self.avg_salary_by_job(country, title)
    by_country(country)
      .by_job_title(title)
      .average(:salary)
      &.round(2)
  end
end
