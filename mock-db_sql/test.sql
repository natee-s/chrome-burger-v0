SELECT
    st.first_name,
    st.last_name
FROM staff as st
LEFT JOIN orders as ord 
ON st.staff_id = ord.staff_id
where ord.staff_id is NULL



