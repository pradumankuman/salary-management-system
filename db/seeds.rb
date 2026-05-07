# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

require "faker"

Employee.delete_all

employees = []

10000.times do
  employees << {
    full_name: Faker::Name.name,
    job_title: Faker::Job.title,
    country: Faker::Address.country,
    salary: rand(30000..150000),
    age: rand(21..60),
    department: Faker::Commerce.department,
    email: Faker::Internet.email,
    created_at: Time.current,
    updated_at: Time.current
  }
end

Employee.insert_all(employees)

puts "Seeded #{Employee.count} employees"
