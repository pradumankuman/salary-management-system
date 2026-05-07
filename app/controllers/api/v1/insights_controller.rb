class Api::V1::InsightsController < ApplicationController
  def country_stats
    render json: Employee.salary_stats(params[:country])
  end

  def job_stats
    render json: {
      avg_salary: Employee.avg_salary_by_job(
        params[:country],
        params[:job_title]
      )
    }
  end

  def metrics
    render json: {
      total_employees: Employee.count,
      avg_age: Employee.average(:age)&.round(2),
      top_paid: Employee.order(salary: :desc).limit(5)
    }
  end
end
