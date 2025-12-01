import pool from "../configs/db.js";

export const getUsers = async(req, res) => {
  try{
    const result = await pool.query("SELECT * FROM public.crud");
    res.json(result.rows);
  } catch(err) {
    console.error(err);
    res.status(500).json({error: err.message})
  }
};

export const createUser = async(req, res) => {
  const {crudname} = req.body;
  if(!crudname) {
    return res.status(400).json({error:"username is required"});
  }
  try{
    const result  = await pool.query("INSERT INTO public.crud(crudname) VALUES($1) RETURNING *" ,[crudname]);
    res.status(201).json(result.rows[0]);
  } catch(err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
};

export const updateUser = async(req, res) => {
  const {crud_id} = req.params; //user Id from URL
  const{crudname} = req.body;

  if(!crudname) {
    return res.status(400).json({error: "At least one field is required to update the table"});
  }
  try{
    const result = await pool.query(
      "UPDATE public.crud SET crudname = COALESCE($1, crudname) WHERE  crud_id = $2 RETURNING *", [crudname, id] //$1, $2 are parameter placeholder used in postgres wich helps avoid SQL injection. COALESCE return the first non_null value.  returning * return the updated row
    );
    if (result.rows.length === 0) {
      return res.status(404).json({error: "user not found"});
    }
    res.json(result.rows[0]);
  } catch(err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
  
};

export const deleteUser = async(req, res) => {
  const {crud_id} = req.params;

  try{
    const result = await pool.query(" DELETE FROM public.crud where crud_id = $1 RETURNING *", [crud_id]);
    if(result.rows.length === 0) {
      return res.status(404).json({error: "user not found"});
    }
    res.json({message: "User deleted successfully", user: result.rows[0]});
  } catch(err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
};