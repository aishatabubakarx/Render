"""Kept for the workflow: makes the Adobe Stock, Shutterstock and Pond5 CSVs (see stock_csv.py)."""
import pathlib, runpy, sys
runpy.run_path(str(pathlib.Path(__file__).with_name("stock_csv.py")), run_name="__main__")
