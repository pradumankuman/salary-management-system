class CreateEmployees < ActiveRecord::Migration[7.1]
  def change
    create_table :employees do |t|
      t.string :full_name
      t.string :job_title
      t.string :country
      t.decimal :salary
      t.integer :age
      t.string :department
      t.string :email

      t.timestamps
    end
  end
end
